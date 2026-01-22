import { Ruler } from 'lucide-react';

const SizingGuidePage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <Ruler className="w-12 h-12 text-military-forest mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Sizing Guide</h1>
        <p className="text-lg text-gray-600">
          Find your perfect fit with our comprehensive sizing charts
        </p>
      </div>

      <div className="space-y-8">
        {/* Uniform Sizing */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Uniform Sizing</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Size
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Chest (inches)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Waist (inches)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sleeve (inches)
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr><td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">XS</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">32-34</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">26-28</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">31-32</td></tr>
                <tr><td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">S</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">34-36</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">28-30</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">32-33</td></tr>
                <tr><td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">M</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">36-38</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">30-32</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">33-34</td></tr>
                <tr><td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">L</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">38-40</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">32-34</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">34-35</td></tr>
                <tr><td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">XL</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">40-42</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">34-36</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">35-36</td></tr>
                <tr><td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">XXL</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">42-44</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">36-38</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">36-37</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Boot Sizing */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Boot Sizing</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    US Size
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    EU Size
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Foot Length (inches)
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr><td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">7</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">40</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">9.625</td></tr>
                <tr><td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">8</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">41</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">9.75</td></tr>
                <tr><td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">9</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">42</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">10.125</td></tr>
                <tr><td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">10</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">43</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">10.25</td></tr>
                <tr><td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">11</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">44</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">10.625</td></tr>
                <tr><td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">12</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">45</td><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">10.75</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Measuring Tips */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">How to Measure</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Chest Measurement</h3>
              <p className="text-sm text-gray-600">
                Measure around the fullest part of your chest, keeping the tape measure level and snug but not tight.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Waist Measurement</h3>
              <p className="text-sm text-gray-600">
                Measure around your natural waistline, which is typically the narrowest part of your torso.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Sleeve Length</h3>
              <p className="text-sm text-gray-600">
                With your arm slightly bent, measure from the center back of your neck to your wrist.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Foot Length</h3>
              <p className="text-sm text-gray-600">
                Stand on a piece of paper and mark the longest toe and heel. Measure the distance between marks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SizingGuidePage;