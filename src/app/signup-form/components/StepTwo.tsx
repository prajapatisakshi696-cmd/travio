"use client";
import { useState } from "react";
import { FiCamera } from "react-icons/fi";
import { AiOutlineClose } from "react-icons/ai";
import { StepProps } from "../type/type";
 
/* Language mapping for dropdown */
const languageMap: Record<string, string> = {
  af: "Afrikaans", sq: "Albanian", am: "Amharic", ar: "Arabic", an: "Aragonese",
  hy: "Armenian", ast: "Asturian", ay: "Aymara", az: "Azerbaijani", eu: "Basque",
  be: "Belarusian", bn: "Bengali", brx: "Bodo", bs: "Bosnian", br: "Breton",
  bg: "Bulgarian", ca: "Catalan", ckb: "Central Kurdish", ce: "Chechen", zh: "Chinese",
  "zh-HK": "Chinese Hong Kong", "zh-CN": "Chinese Simplified", "zh-TW": "Chinese Traditional",
  co: "Corsican", hr: "Croatian", cs: "Czech", da: "Danish", dv: "Dhivehi",
  nl: "Dutch", dz: "Dzongkha", en: "English", "en-AU": "English (Australia)",
  "en-CA": "English (Canada)", "en-IN": "English (India)", "en-NZ": "English (New Zealand)",
  "en-ZA": "English (South Africa)", "en-GB": "English (United Kingdom)",
  "en-US": "English (United States)", eo: "Esperanto", et: "Estonian", ee: "Ewe",
  fo: "Faroese", fil: "Filipino", fi: "Finnish", fr: "French", "fr-CA": "French Canada",
  "fr-FR": "French France", "fr-CH": "French Switzerland", gl: "Galician", ka: "Georgian",
  de: "German", "de-AT": "German Austria", "de-DE": "German Germany",
  "de-LI": "German Liechtenstein", "de-CH": "German Switzerland", el: "Greek",
  gn: "Guarani", gu: "Gujarati", ha: "Hausa", haw: "Hawaiian", he: "Hebrew",
  hi: "Hindi", hu: "Hungarian", is: "Icelandic", id: "Indonesian", ia: "Interlingua",
  iu: "Inuktitut", ga: "Irish", it: "Italian", "it-IT": "Italian Italy",
  "it-CH": "Italian Switzerland", ja: "Japanese", kl: "Kalaallisut", kn: "Kannada",
  ks: "Kashmiri", kk: "Kazakh", km: "Khmer", rw: "Kinyarwanda", ko: "Korean",
  ku: "Kurdish", ky: "Kyrgyz", lo: "Lao", la: "Latin", lv: "Latvian", ln: "Lingala",
  lt: "Lithuanian", lg: "Luganda", lb: "Luxembourgish", mk: "Macedonian", mai: "Maithili",
  ms: "Malay", ml: "Malayalam", mt: "Maltese", mni: "Manipuri", mr: "Marathi",
  mn: "Mongolian", ne: "Nepali", nso: "Northern Sotho", no: "Norwegian",
  nb: "Norwegian Bokmål", nn: "Norwegian Nynorsk", oc: "Occitan", or: "Oriya",
  om: "Oromo", os: "Ossetian", ps: "Pashto", fa: "Persian", pl: "Polish",
  pt: "Portuguese", "pt-BR": "Portuguese Brazil", "pt-PT": "Portuguese Portugal",
  pa: "Punjabi", qu: "Quechua", ro: "Romanian", mo: "Romanian Moldova", rm: "Romansh",
  ru: "Russian", sm: "Samoan", sat: "Santali", sc: "Sardinian", gd: "Scottish Gaelic",
  sr: "Serbian", sh: "Serbo-Croatian", sn: "Shona", sd: "Sindhi", si: "Sinhala",
  sk: "Slovak", sl: "Slovenian", so: "Somali", st: "Southern Sotho", es: "Spanish",
  "es-AR": "Spanish Argentina", "es-419": "Spanish Latin America", "es-MX": "Spanish Mexico",
  "es-ES": "Spanish Spain", "es-US": "Spanish United States", su: "Sundanese",
  sw: "Swahili", sv: "Swedish", tg: "Tajik", ta: "Tamil", tt: "Tatar", te: "Telugu",
  th: "Thai", ti: "Tigrinya", to: "Tongan", tn: "Tswana", tr: "Turkish", tk: "Turkmen",
  tw: "Twi", udm: "Udmurt", uk: "Ukrainian", ur: "Urdu", ug: "Uyghur", uz: "Uzbek",
  ve: "Venda", vi: "Vietnamese", wa: "Walloon", cy: "Welsh", fy: "Western Frisian",
  wo: "Wolof", xh: "Xhosa", yi: "Yiddish", yo: "Yoruba", za: "Zhuang", zu: "Zulu",
};
 
export default function StepTwo({ userData, onNext }: StepProps) {
  const [gender, setGender] = useState(userData.gender || "");
  const [dob, setDob] = useState(userData.dob || "");
  const [country, setCountry] = useState(userData.country || "");
  const [bio, setBio] = useState(userData.bio || "");
 
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [languages, setLanguages] = useState<string[]>(userData.languages || []);
  const [errorMessage, setErrorMessage] = useState("");
 
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      const url = URL.createObjectURL(file);
      setAvatarPreview(url);
    }
  };
 
  const handleLanguageSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && !languages.includes(value)) {
      setLanguages((prev) => [...prev, value]);
    }
    e.target.value = "";
  };
 
  const removeLanguage = (lang: string) => {
    setLanguages((prev) => prev.filter((l) => l !== lang));
  };
 
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
 
    if (!gender) {
      setErrorMessage("Please select your gender");
      return;
    }
    if (!dob) {
      setErrorMessage("Please enter your date of birth");
      return;
    }
    if (!country) {
      setErrorMessage("Please select your country");
      return;
    }
    if (languages.length === 0) {
      setErrorMessage("Please select at least one language");
      return;
    }
 
    setErrorMessage("");
    const payload = { gender, dob, country, bio, languages, profilePicture: avatarFile };
    console.log(payload);
    onNext(payload);
  };
 
  return (
    <>
      <h2 className="mb-6 text-center text-2xl font-bold text-[#173F4B]">
        Setup Your Profile
      </h2>
 
      {/* Avatar selector */}
      <label className="mb-2 block text-sm font-medium text-gray-700">
        Profile Picture
      </label>
      <div className="mb-6 flex justify-center rounded-xl border border-dashed border-gray-300 bg-[#EAF5F3] p-6">
        <label className="relative cursor-pointer">
          <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-gray-300 bg-gray-200">
            {avatarPreview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarPreview}
                alt="avatar"
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-center text-xs text-gray-500">Add Photo</span>
            )}
          </div>
          <span className="absolute -bottom-1 -right-1 rounded-full border-2 border-white bg-[#173F4B] p-2 text-white shadow">
            <FiCamera size={14} />
          </span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatarChange}
          />
        </label>
      </div>
 
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Gender */}
        <div>
          <label htmlFor="gender" className="mb-1.5 block text-sm font-medium text-gray-700">
            Gender <span className="text-red-500">*</span>
          </label>
          <select
            id="gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-[#173F4B] focus:ring-1 focus:ring-[#173F4B]"
            required
          >
            <option value="">Select an Option</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="non-binary">Non-binary</option>
            <option value="prefer-not">Prefer not to say</option>
          </select>
        </div>
 
        {/* Date of Birth */}
        <div>
          <label htmlFor="dob" className="mb-1.5 block text-sm font-medium text-gray-700">
            Date of Birth <span className="text-red-500">*</span>
          </label>
          <input
            id="dob"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-[#173F4B] focus:ring-1 focus:ring-[#173F4B]"
            required
          />
        </div>
 
        {/* Country */}
        <div>
          <label htmlFor="country" className="mb-1.5 block text-sm font-medium text-gray-700">
            Country <span className="text-red-500">*</span>
          </label>
          <select
            id="country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-[#173F4B] focus:ring-1 focus:ring-[#173F4B]"
            required
          >
            <option value="">Select Your Country</option>
            <option value="India">India</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Canada">Canada</option>
            <option value="Australia">Australia</option>
          </select>
        </div>
 
        {/* Languages */}
        <div>
          <label htmlFor="languages" className="mb-1.5 block text-sm font-medium text-gray-700">
            Language <span className="text-red-500">*</span>
          </label>
          <select
            id="languages"
            name="languages"
            defaultValue=""
            onChange={handleLanguageSelect}
            className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-[#173F4B] focus:ring-1 focus:ring-[#173F4B]"
          >
            <option value="">Select Your Language</option>
            {Object.entries(languageMap).map(([code, label]) => (
              <option key={code} value={code}>
                {label}
              </option>
            ))}
          </select>
 
          {languages.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {languages.map((lang) => (
                <span
                  key={lang}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#173F4B]/10 px-3 py-1 text-xs font-medium text-[#173F4B]"
                >
                  {languageMap[lang] || lang}
                  <button
                    type="button"
                    aria-label={`Remove ${languageMap[lang] || lang}`}
                    onClick={() => removeLanguage(lang)}
                    className="text-[#173F4B]/70 transition hover:text-[#173F4B]"
                  >
                    <AiOutlineClose size={12} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
 
        {/* Bio */}
        <div>
          <label htmlFor="bio" className="mb-1.5 block text-sm font-medium text-gray-700">
            Bio
          </label>
          <textarea
            id="bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Write Your Bio"
            rows={4}
            className="w-full resize-none rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-[#173F4B] focus:ring-1 focus:ring-[#173F4B]"
          />
        </div>
 
        {errorMessage && (
          <p className="text-xs font-medium text-red-500">{errorMessage}</p>
        )}
 
        <button
          type="submit"
          className="w-full rounded-lg bg-[#173F4B] py-3 text-sm font-semibold text-white transition hover:bg-[#12323E]"
        >
          Continue
        </button>
      </form>
    </>
  );
}