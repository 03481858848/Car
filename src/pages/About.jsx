import React from 'react';

function CarRent() {
  const cars = [
    {
      name: 'Toyota Corolla',
      price: 45,
      image: 'https://cdn.pixabay.com/photo/2012/05/29/00/43/car-49278_960_720.jpg',
    },
    {
      name: 'Honda Civic',
      price: 55,
      image: 'https://cdn.pixabay.com/photo/2015/01/19/13/51/car-604019_960_720.jpg',
    },
    {
      name: 'BMW X5',
      price: 95,
      image: 'https://cdn.pixabay.com/photo/2016/11/29/06/15/auto-1868726_960_720.jpg',
    },
  ];

  return (
    <section className="bg-gray-100 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Rent a Car Today</h2>
        <p className="text-gray-600 mb-8">
          Choose from a wide range of vehicles at affordable prices. Book your car in just a few clicks.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img src={car.image} alt={car.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{car.name}</h3>
                <p className="text-gray-700 mb-4">${car.price}/day</p>
                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CarRent;
