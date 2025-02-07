import { dresses } from "@/constants/DressesType";
import DressCard from "./dress-card";

const Dresses = () => {
  return (
    <section className="py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-5 gap-x-8 gap-y-6 text-3xl text-center">
          {dresses.map((dress) => (
            <DressCard
              key={dress.id}
              name={dress.name}
              image={dress.image}
              href={dress.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Dresses;
