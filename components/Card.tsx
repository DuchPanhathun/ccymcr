import Link from "next/link";

interface CardProps {
  title: string;
  description: string;
  image?: string;
  badge?: string;
  badgeColor?: "primary" | "orange" | "blue" | "red" | "green";
  link?: string;
  footer?: React.ReactNode;
}

export default function Card({ title, description, image, badge, badgeColor = "primary", link, footer }: CardProps) {
  const badgeColors = {
    primary: "bg-primary text-white",
    orange: "bg-secondary-orange text-white",
    blue: "bg-secondary-blue text-white",
    red: "bg-secondary-red text-white",
    green: "bg-secondary-green text-white",
  };

  const content = (
    <>
      {image && (
        <div
          className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-xl"
          style={image ? { backgroundImage: `url(${image})`, backgroundSize: "cover", backgroundPosition: "center" } : {}}
        />
      )}
      <div className="p-6 flex-1 flex flex-col">
        {badge && (
          <span
            className={`inline-block self-start px-3 py-1 rounded-full text-xs font-semibold mb-3 ${badgeColors[badgeColor]}`}
          >
            {badge}
          </span>
        )}
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed flex-1">{description}</p>
        {footer && <div className="mt-4 pt-4 border-t border-gray-100">{footer}</div>}
      </div>
    </>
  );

  if (link) {
    return (
      <Link
        href={link}
        className="flex flex-col bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100 overflow-hidden group focus:outline-none focus:ring-2 focus:ring-secondary-blue"
      >
        {content}
        <div className="px-6 pb-6">
          <span className="text-secondary-blue font-medium text-sm group-hover:underline inline-flex items-center gap-1">
            Learn more
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </Link>
    );
  }

  return (
    <div className="flex flex-col bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">{content}</div>
  );
}
