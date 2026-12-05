import highlightsData from "../../data/tripHighlights.json";


export default function TripHighlights() {
    const { title, highlights } = highlightsData as TripHighlightsData;

    return (
        <div className="bg-white p-6 border shadow-sm space-y-4">

            <h3 className="text-sm font-medium text-gray-900 ">
                {title}
            </h3>

            <div className="flex flex-wrap gap-3">
                {highlights.map((item, index) => (
                    <div
                        key={index}
                        className="
              px-4
              py-2
              border
              text-sm
              text-gray-700
              bg-white
              whitespace-nowrap
              hover:bg-[#EAF5F3]
              hover:border-gray-400
              transition
            "
                    >
                        {item}
                    </div>
                ))}
            </div>
        </div>
    );
}
