import tripOverviewData from "../../data/tripOverview.json";


export default function TripOverview() {
  const {
    title,
    description,
    route,
    dates,
    budget,
    travelers,
    details,
  } = tripOverviewData as TripOverviewData;

  return (

    <div className="bg-white p-6 shadow-sm border space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">
              Trip Overview
            </h2>

      <p className="text-sm text-gray-700">
        {description}
      </p>

      {/* Top info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InfoItem label="Route" value={route} />
        <InfoItem label="Dates" value={dates} />
        <InfoItem label="Budget" value={budget} />
        <InfoItem label="Travelers" value={travelers} />
      </div>

      {/* Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {details.map((item, index) => (
          <InfoItem
            key={index}
            label={item.title}
            value={item.value}
          />
        ))}
      </div>
    </div>
  );
}

type InfoItemProps = {
  label: string;
  value: string;
};
function InfoItem({ label, value }: InfoItemProps) {
  return (
    <div className="p-3 border ">
      <p className="text-sm font-medium text-gray-700">
        {label}
      </p>
      <p className="text-sm text-gray-500">
        {value}
      </p>
    </div>
  );
}
