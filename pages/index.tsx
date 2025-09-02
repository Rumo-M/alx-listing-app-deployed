import PropertyCard from "@/components/property/PropertyCard";

const mockProperty = {
  id: 1,
  title: "Modern Apartment in Cape Town",
  location: "Cape Town, South Africa",
  price: 1200,
  image: "https://via.placeholder.com/400x300",
};

export default function Home() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
      <PropertyCard
        id={mockProperty.id}
        title={mockProperty.title}
        location={mockProperty.location}
        price={mockProperty.price}
        image={mockProperty.image}
      />
    </div>
  );
}
