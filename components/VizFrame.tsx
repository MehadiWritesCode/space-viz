"use client";
export default function VizFrame({
  src,
  title,
}: {
  src: string;
  title: string;
}) {
  return (
    <iframe
      src={src}
      title={title}
      className="block w-full h-full border-none"
      sandbox="allow-scripts allow-same-origin"
    />
  );
}
