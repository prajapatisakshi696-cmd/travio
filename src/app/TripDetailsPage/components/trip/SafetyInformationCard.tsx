import safetyData from "../../data/safetyInformation.json";



export default function SafetyInformationCard() {
  const { title, points } =
    safetyData as SafetyInformationData;

  return (
    <div className="shadow-sm bg-green-100 px-4 py-3 border border-gray-200 space-y-3">
      <h3 className="text-sm font-medium text-gray-900">
        {title}
      </h3>

      <ul className="space-y-2">
        {points.map((point, index) => (
          <li
            key={index}
            className="text-sm text-gray-600 leading-relaxed"
          >
            • {point}
          </li>
        ))}
      </ul>
    </div>
  );
}
