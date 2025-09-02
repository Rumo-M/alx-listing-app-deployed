import React from "react";

interface PropertyCardProps {
  id: number;
  title: string;
  location: string;
  price: number;
  image: string;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  id,
  title,
  location,
  price,
  image,
}) => {
  return (
    <div
      key={id}
      className="rounded-2xl shadow-md overflow-hidden bg-white hover:shadow-lg transition duration-300"
    >
      {/* Property Image */}
      <div className="w-full h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Property Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-500">{location}</p>
        <p className="mt-2 text-base font-bold text-gray-900">R {price}/night</p>
      </div>
    </div>
  );
};

export default PropertyCard;
