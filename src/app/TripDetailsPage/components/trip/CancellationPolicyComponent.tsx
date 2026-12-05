import policyData from "../../data/cancellationPolicy.json";



export default function CancellationPolicyCard() {
  const { title, points } =
    policyData as CancellationPolicyData;

  return (
    <div className="shadow-sm bg-gray-300 px-4 py-3 border border-gray-300 space-y-3">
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
