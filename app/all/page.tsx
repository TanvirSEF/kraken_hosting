import Link from 'next/link';
import { getTranslations } from "next-intl/server";

interface PageItem {
  path: string;
  name: string;
  description: string;
  category: string;
}

export default async function AllPagesPage() {
  const t = await getTranslations("AllPagesPage");
  const pages = t.raw("pages") as PageItem[];
  const categories = t.raw("categories") as Record<string, string>;
  const grouped = Object.entries(categories).map(([categoryKey, label]) => ({
    label,
    pages: pages.filter((page) => page.category === categoryKey),
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t("title")}</h1>
          <p className="text-lg text-gray-600">
            {t("subtitle")}
          </p>
        </div>

        <div className="space-y-8">
          {grouped.map((group) => (
            <div key={group.label} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
                <h2 className="text-2xl font-bold text-white">{group.label}</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {group.pages.map((page) => (
                  <Link
                    key={page.path}
                    href={page.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-6 py-4 hover:bg-gray-50 transition-colors duration-200 group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {page.name}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">{page.description}</p>
                      </div>
                      <div className="ml-4 flex items-center text-gray-400 group-hover:text-blue-600 transition-colors">
                        <span className="text-sm font-mono bg-gray-100 px-3 py-1 rounded">
                          {page.path}
                        </span>
                        <svg
                          className="ml-3 h-5 w-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            {t("total_pages")} <span className="font-semibold text-gray-700">{pages.length}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
