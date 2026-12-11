import { useEffect, useState } from "react";
import {
  CircleMarker,
  GeoJSON,
  MapContainer,
  TileLayer,
  Tooltip,
} from "react-leaflet";
import type { LatLngBoundsExpression } from "leaflet";
import type { FeatureCollection } from "geojson";
import { getCompanyList } from "../services/api";
import "leaflet/dist/leaflet.css";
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
const australiaBounds: LatLngBoundsExpression = [
  [-45, 112],
  [-9, 155],
];
const companyCodes = [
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
];

const MiningMap = () => {
  const [geography, setGeography] = useState<FeatureCollection | null>(null);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [mapError, setMapError] = useState<string | null>(null);
  const [companyError, setCompanyError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(geoUrl, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Map request failed (${response.status})`);
        }
        return response.json() as Promise<FeatureCollection>;
      })
      .then(setGeography)
      .catch((error: Error) => {
        if (!controller.signal.aborted) setMapError(error.message);
      });

    getCompanyList(companyCodes)
      .then((data: CompanyResponse) => {
        if (data.company_list) {
          setCompanies(data.company_list);
        } else {
          setCompanyError("No company list found in the response.");
        }
      })
      .catch((error: Error) => setCompanyError(error.message));

    return () => controller.abort();
  }, []);

  return (
    <section className="mining-map" aria-label="Australian mining companies">
      {companyError && (
        <p className="mining-map__error" role="alert">
          Unable to load companies: {companyError}
        </p>
      )}
      {mapError && (
        <p className="mining-map__error" role="alert">
          Unable to load state boundaries: {mapError}
        </p>
      )}
      {!geography && !mapError && (
        <p className="mining-map__loading" role="status">
          Loading state boundaries…
        </p>
      )}
      <MapContainer
        bounds={australiaBounds}
        boundsOptions={{ padding: [16, 16] }}
        minZoom={4}
        maxZoom={17}
        maxBounds={australiaBounds}
        maxBoundsViscosity={1}
        scrollWheelZoom
        className="mining-map__canvas"
      >
        <TileLayer
          url="https://tile.opentopomap.org/{z}/{x}/{y}.png"
          minZoom={3}
          maxZoom={17}
          attribution='Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, SRTM | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)'
        />

        {geography && (
          <GeoJSON
            data={geography}
            style={{ color: "#586b62", weight: 1, fillOpacity: 0 }}
          />
        )}

        {companies.map((company) => (
          <CircleMarker
            key={company.id}
            center={[company.latitude, company.longitude]}
            radius={4}
            pathOptions={{
              className: "company-marker-dot",
              color: "#ffffff",
              weight: 1,
              fillColor: "#dc2626",
              fillOpacity: 1,
            }}
          >
            <Tooltip
              direction="top"
              offset={[0, -5]}
              opacity={1}
              interactive
              className="company-tooltip"
            >
              <div className="company-tooltip__content">
                {company.website ? (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${company.stock_code} website`}
                  >
                    {company.stock_code}
                  </a>
                ) : (
                  <strong>{company.stock_code}</strong>
                )}
                <strong>{company.Company_name}</strong>
                {company.address && <span>{company.address}</span>}
              </div>
            </Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
    </section>
  );
};

export default MiningMap;
