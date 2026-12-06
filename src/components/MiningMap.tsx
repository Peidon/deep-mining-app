import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import { useEffect, useMemo, useState } from "react";
import { geoMercator } from "d3-geo";
import type { FeatureCollection } from "geojson";
import { getCompanyList } from "../services/api";
import "./MiningMap.css";

type Company = {
  id: string;
  stock_code: string;
  Company_name: string;
  website?: string;
  latitude: number;
  longitude: number;
  address?: string;
};

type CompanyResponse = { company_list?: Company[] };

const geoUrl = `${import.meta.env.BASE_URL}australia-states.geojson`;
const width = 800;
const height = 600;
const minZoom = 1;
const maxZoom = 8;

const MiningMap = () => {
  const [geography, setGeography] = useState<FeatureCollection | null>(null);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [mapError, setMapError] = useState<string | null>(null);
  const [companyError, setCompanyError] = useState<string | null>(null);
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 });

  useEffect(() => {
    fetch(geoUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data: FeatureCollection) => setGeography(data))
      .catch((error) => setMapError(error.message));

    getCompanyList([
      "VAL",
      "BC8",
      "WTM",
      "GXY",
      "RRL",
      "BHP",
      "RIO",
      "FMG",
      "GGR",
      "NST",
      "SFR",
      "MCR",
      "AIM",
      "GPR",
      "LRS",
      "NCM",
      "RSG",
      "S32",
      "WPL",
    ])
      .then((data: CompanyResponse) => {
        if (data.company_list) {
          setCompanies(data.company_list);
        } else {
          setCompanyError("No company list found in the response.");
        }
      })
      .catch((error) => setCompanyError(error.message));
  }, []);

  // Fit the actual boundaries, including islands, instead of guessing a scale.
  const projection = useMemo(
    () =>
      geography &&
      geoMercator().fitExtent(
        [
          [24, 24],
          [width - 24, height - 24],
        ],
        geography,
      ),
    [geography],
  );

  if (mapError)
    return <p role="alert">Unable to load the Australian map: {mapError}</p>;
  if (!geography || !projection)
    return <p role="status">Loading Australian map…</p>;

  return (
    <div className="mining-map">
      {companyError && (
        <p role="alert">Unable to load companies: {companyError}</p>
      )}
      <ComposableMap
        width={width}
        height={height}
        projection={projection}
        role="region"
        aria-label="Map of Australian states and territories"
        style={{ display: "block", width: "100%", height: "auto" }}
        onWheel={(event) => {
          event.preventDefault();
          const bounds = event.currentTarget.getBoundingClientRect();
          const cursorX =
            ((event.clientX - bounds.left) / bounds.width) * width;
          const cursorY =
            ((event.clientY - bounds.top) / bounds.height) * height;
          const zoomFactor = Math.exp(-event.deltaY * 0.002);

          setView((current) => {
            const scale = Math.min(
              maxZoom,
              Math.max(minZoom, current.scale * zoomFactor),
            );
            const ratio = scale / current.scale;

            return {
              scale,
              x: cursorX - (cursorX - current.x) * ratio,
              y: cursorY - (cursorY - current.y) * ratio,
            };
          });
        }}
      >
        {/* Zoom the map and markers together; marker contents compensate below. */}
        <g transform={`translate(${view.x} ${view.y}) scale(${view.scale})`}>
          <Geographies geography={geography}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#77a192ff"
                  stroke="#b5b3b3ff"
                  strokeWidth={0.5}
                />
              ))
            }
          </Geographies>
          {companies.map((company) => (
            <Marker
              key={company.id}
              coordinates={[company.longitude, company.latitude]}
            >
              {/* Inverse scale keeps marker and popup screen sizes constant. */}
              <g
                className="company-marker"
                transform={`scale(${1 / view.scale})`}
              >
                <title>{`${company.stock_code}: ${company.Company_name}`}</title>
                <circle className="company-marker__dot" r={3} />
                <foreignObject x={4} y={-58} width={230} height={110}>
                  <div className="company-popup">
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${company.stock_code} website`}
                    >
                      {company.stock_code}
                    </a>
                    <strong>{company.Company_name}</strong>
                    <span>{company.address}</span>
                  </div>
                </foreignObject>
              </g>
            </Marker>
          ))}
        </g>
      </ComposableMap>
    </div>
  );
};

export default MiningMap;
