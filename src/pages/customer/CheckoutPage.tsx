import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, Banknote } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useProductStore } from '@/store/productStore';
import { useOrderStore } from '@/store/orderStore';
import { useAuthStore } from '@/store/authStore';
import { PAYMENT_METHODS, SHIPPING_METHODS, TAX_RATE } from '@/utils/constants';
import { formatPrice } from '@/utils/helpers';
import { supabasePaymentApi } from '@/services/supabase-api';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';

// Validation schemas
const shippingSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  zipCode: z.string().min(5, 'ZIP code must be at least 5 digits'),
  country: z.string().min(1, 'Country is required'),
});

const cardSchema = z.object({
  name: z.string().min(1, 'Cardholder name is required'),
  number: z.string().min(16, 'Card number must be 16 digits').max(19, 'Invalid card number'),
  expiry: z.string().regex(/^\d{2}\/\d{2}$/, 'Expiry must be MM/YY format'),
  cvv: z.string().min(3, 'CVV must be 3-4 digits').max(4, 'CVV must be 3-4 digits'),
});

const walletSchema = z.object({
  walletId: z.string().min(1, 'Wallet ID or Phone is required'),
});

type ShippingFormData = z.infer<typeof shippingSchema>;
type CardFormData = z.infer<typeof cardSchema>;
type WalletFormData = z.infer<typeof walletSchema>;

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedShipping, setSelectedShipping] = useState(SHIPPING_METHODS[0]);
  const [selectedPayment, setSelectedPayment] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [shippingData, setShippingData] = useState<ShippingFormData | null>(null);

  const { cart, clearCart, getCartTotal } = useCartStore();
  const { products } = useProductStore();
  const { createOrder } = useOrderStore();
  const { user } = useAuthStore();

  // Forms
  const shippingForm = useForm<ShippingFormData>({
    resolver: zodResolver(shippingSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: user?.email || '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'United States',
    },
  });

  const cardForm = useForm<CardFormData>({
    resolver: zodResolver(cardSchema),
  });

  const walletForm = useForm<WalletFormData>({
    resolver: zodResolver(walletSchema),
  });

  const cartItems = cart.items.map(item => {
    const product = products.find(p => p.id === item.productId);
    return product ? { ...item, product } : null;
  }).filter(Boolean);

  const subtotal = getCartTotal();
  const shippingCost = selectedShipping.price;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shippingCost + tax;

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleShippingSubmit = (data: ShippingFormData) => {
    setShippingData(data);
    setCurrentStep(2);
  };

  const handlePaymentSubmit = async () => {
    if (!selectedPayment) {
      toast.error('Please select a payment method');
      return;
    }

    const paymentMethod = PAYMENT_METHODS.find(m => m.id === selectedPayment);
    if (!paymentMethod) return;

    let paymentDetails: any = { method: paymentMethod };

    // Validate payment-specific data
    if (paymentMethod.type === 'card') {
      const cardData = cardForm.getValues();
      const cardValidation = cardSchema.safeParse(cardData);
      if (!cardValidation.success) {
        toast.error('Please fill in all card details');
        return;
      }
      paymentDetails.cardDetails = cardData;
    } else if (paymentMethod.type === 'esewa' || paymentMethod.type === 'khalti') {
      const walletData = walletForm.getValues();
      const walletValidation = walletSchema.safeParse(walletData);
      if (!walletValidation.success) {
        toast.error('Please enter your wallet ID or phone number');
        return;
      }
      paymentDetails.walletId = walletData.walletId;
    }

    setIsProcessing(true);

    try {
      // Create order first
      const orderData = {
        userId: user!.id,
        items: cartItems.map(item => ({
          ...item!,
          product: item!.product!,
        })),
        shippingAddress: shippingData!,
        paymentMethod: paymentMethod.name,
        paymentStatus: 'paid' as const,
        deliveryStatus: 'pending' as const,
        subtotal,
        shipping: shippingCost,
        tax,
        total,
      };

      const order = await createOrder(orderData);

      // Simulate payment
      const paymentResult = await supabasePaymentApi.simulatePayment(order.id, paymentDetails);

      if (paymentResult.success) {
        // Update order with payment info
        const updatedOrder = {
          ...order,
          paymentStatus: paymentMethod.type === 'cod' ? 'cod_pending' as const : 'paid' as const,
          transactionRef: paymentResult.transactionRef,
        };

        // Store updated order
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        const orderIndex = orders.findIndex((o: any) => o.id === order.id);
        if (orderIndex !== -1) {
          orders[orderIndex] = updatedOrder;
          localStorage.setItem('orders', JSON.stringify(orders));
        }

        clearCart();
        toast.success('Order placed successfully!');
        navigate(`/orders/${order.id}?success=true`);
      } else {
        toast.error(paymentResult.error || 'Payment failed');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('Failed to process order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const steps = [
    { number: 1, title: 'Shipping', completed: currentStep > 1 },
    { number: 2, title: 'Review', completed: currentStep > 2 },
    { number: 3, title: 'Payment', completed: false },
    { number: 4, title: 'Done', completed: false },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                step.completed || currentStep === step.number
                  ? 'border-military-forest bg-military-forest text-white'
                  : 'border-gray-300 text-gray-500'
              }`}>
                {step.completed ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span className="text-sm font-medium">{step.number}</span>
                )}
              </div>
              <span className={`ml-2 text-sm font-medium ${
                step.completed || currentStep === step.number
                  ? 'text-military-forest'
                  : 'text-gray-500'
              }`}>
                {step.title}
              </span>
              {index < steps.length - 1 && (
                <div className={`w-16 h-0.5 mx-4 ${
                  step.completed ? 'bg-military-forest' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Step 1: Shipping Information */}
          {currentStep === 1 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Shipping Information</h2>
              <form onSubmit={shippingForm.handleSubmit(handleShippingSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      First Name *
                    </label>
                    <input
                      {...shippingForm.register('firstName')}
                      className="input-field"
                      placeholder="Enter first name"
                    />
                    {shippingForm.formState.errors.firstName && (
                      <p className="text-sm text-red-600 mt-1">
                        {shippingForm.formState.errors.firstName.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Last Name *
                    </label>
                    <input
                      {...shippingForm.register('lastName')}
                      className="input-field"
                      placeholder="Enter last name"
                    />
                    {shippingForm.formState.errors.lastName && (
                      <p className="text-sm text-red-600 mt-1">
                        {shippingForm.formState.errors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      {...shippingForm.register('email')}
                      type="email"
                      className="input-field"
                      placeholder="Enter email"
                    />
                    {shippingForm.formState.errors.email && (
                      <p className="text-sm text-red-600 mt-1">
                        {shippingForm.formState.errors.email.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone *
                    </label>
                    <input
                      {...shippingForm.register('phone')}
                      type="tel"
                      className="input-field"
                      placeholder="Enter phone number"
                    />
                    {shippingForm.formState.errors.phone && (
                      <p className="text-sm text-red-600 mt-1">
                        {shippingForm.formState.errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address *
                  </label>
                  <input
                    {...shippingForm.register('address')}
                    className="input-field"
                    placeholder="Enter street address"
                  />
                  {shippingForm.formState.errors.address && (
                    <p className="text-sm text-red-600 mt-1">
                      {shippingForm.formState.errors.address.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      City *
                    </label>
                    <input
                      {...shippingForm.register('city')}
                      className="input-field"
                      placeholder="Enter city"
                    />
                    {shippingForm.formState.errors.city && (
                      <p className="text-sm text-red-600 mt-1">
                        {shippingForm.formState.errors.city.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      State *
                    </label>
                    <input
                      {...shippingForm.register('state')}
                      className="input-field"
                      placeholder="Enter state"
                    />
                    {shippingForm.formState.errors.state && (
                      <p className="text-sm text-red-600 mt-1">
                        {shippingForm.formState.errors.state.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      ZIP Code *
                    </label>
                    <input
                      {...shippingForm.register('zipCode')}
                      className="input-field"
                      placeholder="Enter ZIP code"
                    />
                    {shippingForm.formState.errors.zipCode && (
                      <p className="text-sm text-red-600 mt-1">
                        {shippingForm.formState.errors.zipCode.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country *
                  </label>
                  <select {...shippingForm.register('country')} className="input-field">
                    <option value="United States">United States</option>
                    <option value="Canada">Canada</option>
                  </select>
                </div>

                {/* Shipping Methods */}
                <div className="mt-8">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Shipping Method</h3>
                  <div className="space-y-3">
                    {SHIPPING_METHODS.map((method) => (
                      <label key={method.id} className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="radio"
                          name="shipping"
                          value={method.id}
                          checked={selectedShipping.id === method.id}
                          onChange={() => setSelectedShipping(method)}
                          className="text-military-forest focus:ring-military-forest"
                        />
                        <div className="ml-3 flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-gray-900">{method.name}</p>
                              <p className="text-sm text-gray-600">{method.description}</p>
                            </div>
                            <span className="font-medium text-military-forest">
                              {formatPrice(method.price)}
                            </span>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-6">
                  <Button type="submit">
                    Continue to Review
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* Step 2: Payment */}
          {currentStep === 2 && (
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Payment Method</h2>
                <Button variant="outline" onClick={() => setCurrentStep(1)}>
                  Back to Shipping
                </Button>
              </div>

              {/* Payment Methods */}
              <div className="space-y-4 mb-8">
                {PAYMENT_METHODS.map((method) => (
                  <label key={method.id} className="block">
                    <div className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      selectedPayment === method.id
                        ? 'border-military-forest bg-military-forest bg-opacity-5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <div className="flex items-center">
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={selectedPayment === method.id}
                          onChange={(e) => setSelectedPayment(e.target.value)}
                          className="text-military-forest focus:ring-military-forest"
                        />
                        <div className="ml-3 flex items-center">
                          <span className="text-2xl mr-3">{method.icon}</span>
                          <div>
                            <p className="font-medium text-gray-900">{method.name}</p>
                            <p className="text-sm text-gray-600">{method.description}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </label>
                ))}
              </div>

              {/* Payment Forms */}
              {selectedPayment === 'card' && (
                <div className="border-t pt-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Card Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Cardholder Name *
                      </label>
                      <input
                        {...cardForm.register('name')}
                        className="input-field"
                        placeholder="Enter cardholder name"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Card Number *
                      </label>
                      <input
                        {...cardForm.register('number')}
                        className="input-field"
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Expiry Date *
                      </label>
                      <input
                        {...cardForm.register('expiry')}
                        className="input-field"
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        CVV *
                      </label>
                      <input
                        {...cardForm.register('cvv')}
                        className="input-field"
                        placeholder="123"
                        maxLength={4}
                      />
                    </div>
                  </div>
                </div>
              )}

              {(selectedPayment === 'esewa' || selectedPayment === 'khalti') && (
                <div className="border-t pt-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    {selectedPayment === 'esewa' ? 'eSewa' : 'Khalti'} Details
                  </h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Wallet ID or Phone Number *
                    </label>
                    <input
                      {...walletForm.register('walletId')}
                      className="input-field"
                      placeholder="Enter your wallet ID or phone number"
                    />
                  </div>
                </div>
              )}

              {selectedPayment === 'cod' && (
                <div className="border-t pt-6">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <Banknote className="w-5 h-5 text-yellow-600 mr-2" />
                      <div>
                        <p className="font-medium text-yellow-800">Cash on Delivery</p>
                        <p className="text-sm text-yellow-700">
                          You will pay when your order is delivered to your address.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-6">
                <Button
                  onClick={handlePaymentSubmit}
                  loading={isProcessing}
                  disabled={!selectedPayment}
                >
                  {selectedPayment === 'cod' ? 'Place Order' : 'Pay Now'}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6 sticky top-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
            
            {/* Items */}
            <div className="space-y-3 mb-6">
              {cartItems.map((item) => (
                <div key={`${item!.productId}-${item!.size}-${item!.color}`} className="flex items-center space-x-3">
                  <img
                    src={item!.product!.imageUrl}
                    alt={item!.product!.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{item!.product!.name}</p>
                    <p className="text-xs text-gray-600">
                      Qty: {item!.quantity}
                      {item!.size && ` • Size: ${item!.size}`}
                      {item!.color && ` • Color: ${item!.color}`}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {formatPrice(item!.product!.price * item!.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="space-y-2 border-t pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">{formatPrice(shippingCost)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax</span>
                <span className="font-medium">{formatPrice(tax)}</span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold text-gray-900">Total</span>
                  <span className="text-lg font-semibold text-military-forest">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;