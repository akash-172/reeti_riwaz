import Image from "next/image";
import Link from "next/link";

interface DressCardProps {
  name: string;
  image: string;
  href: string;
}

const DressCard = ({ name, href }: DressCardProps) => {
  return (
    <Link
      href={href}
      className="group flex flex-col items-center gap-3 transition-transform hover:scale-105"
    >
      <div className="relative w-16 h-16 sm:w-32 sm:h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden border-2 border-primary/10">
        <Image
          src="/images/placeholder.png"
          alt={name}
          fill
          className="object-cover transition-transform group-hover:scale-110"
        />
      </div>
      <h3 className="text-sm font-medium text-center">{name}</h3>
    </Link>
  );
};

export default DressCard;
