import Image from "next/image";

const photos = [
  {
    src: "/images/67f7fe4b720c803970fc849c.jpeg",
    alt: "Rich latte with heart art, iced coffee",
  },
  {
    src: "/images/6854c6eb04d5bf18b2075657.jpeg",
    alt: "Fresh cream pouring into iced coffee",
  },
  {
    src: "/images/6854c564add80f623eb771a3.jpeg",
    alt: "Creamy latte with leaf art",
  },
  {
    src: "/images/67e4d44213c4b61ddb0c5226.png",
    alt: "Barista pouring fresh matcha iced latte",
  },
];

export function PhotoStrip() {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4">
      {photos.map((photo) => (
        <div key={photo.src} className="relative aspect-square">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 768px) 25vw, 50vw"
            className="object-cover"
          />
        </div>
      ))}
    </section>
  );
}
