"use client";

import Image from "next/image";
import { useState } from "react";

export function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [selected, setSelected] = useState(images[0]);

  return (
    <div className="space-y-4">
      <div className="glass-panel overflow-hidden rounded-[34px] border">
        <Image
          src={selected}
          alt={name}
          width={960}
          height={1100}
          className="h-[420px] w-full object-cover sm:h-[560px]"
        />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {images.map((image) => (
          <button
            key={image}
            type="button"
            onClick={() => setSelected(image)}
            className="glass-panel overflow-hidden rounded-[22px] border transition hover:-translate-y-0.5"
          >
            <Image
              src={image}
              alt={`${name} preview`}
              width={360}
              height={360}
              className="h-28 w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
