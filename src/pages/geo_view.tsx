import MiningMap from "../components/MiningMap";
import "./geo_view.css";

const GeoView = () => (
  <div className="geo-view">
    <header className="geo-view__header">
      <a className="geo-view__brand" href="#surface-assays" aria-label="Geological Survey of Western Australia home">
        <span className="geo-view__brand-mark" aria-hidden="true">
          <span>GSWA</span>
        </span>
        <span className="geo-view__brand-name">
          Western Australia Exploration Geochemistry Online
        </span>
      </a>

      <nav className="geo-view__nav" aria-label="Main navigation">
        <a href="#downhole-assays">Downhole assays</a>
        <a href="#surface-assays" aria-current="page">
          Surface assays
        </a>
        <a href="#help">Help</a>
      </nav>
    </header>

    <main className="geo-view__main" id="surface-assays">
      <h1>Surface assays</h1>

      <div className="geo-view__workspace">
        <section className="geo-view__filters" aria-labelledby="filter-heading">
          <h2 id="filter-heading">Filter search results</h2>

          <form
            className="geo-view__form"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="geo-view__field geo-view__field--company">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="search"
                defaultValue="black cat"
                placeholder="All companies"
              />
              <p>Partial or complete company name. Case insensitive</p>
            </div>

            <div className="geo-view__field geo-view__field--sample-type">
              <label htmlFor="sample-type">Sample Type</label>
              <select id="sample-type" name="sampleType" defaultValue="all">
                <option value="all">All</option>
                <option value="soil">Soil</option>
                <option value="rock">Rock</option>
                <option value="stream-sediment">Stream sediment</option>
              </select>
            </div>

            <div className="geo-view__field geo-view__field--tenement">
              <label htmlFor="tenement-id">Tenement ID</label>
              <input
                id="tenement-id"
                name="tenementId"
                type="text"
                placeholder="All"
              />
              <p>Format e.g: E0401441</p>
            </div>

            <div className="geo-view__field geo-view__field--mapsheet">
              <label htmlFor="mapsheet">Mapsheet</label>
              <select id="mapsheet" name="mapsheet" defaultValue="all">
                <option value="all">All</option>
                <option value="250k">1:250,000</option>
                <option value="100k">1:100,000</option>
              </select>
            </div>

            <div className="geo-view__field geo-view__field--report">
              <label htmlFor="report-number">Report Number</label>
              <input
                id="report-number"
                name="reportNumber"
                type="text"
                autoComplete="off"
              />
              <p>Number or WAMEX report ID</p>
            </div>

            <div className="geo-view__field geo-view__field--sample-id">
              <label htmlFor="company-sample-id">Company Sample ID</label>
              <input
                id="company-sample-id"
                name="companySampleId"
                type="text"
                autoComplete="off"
              />
            </div>

            <div className="geo-view__actions">
              <button type="submit">Search assays</button>
              <button type="reset">Clear filters</button>
            </div>
          </form>
        </section>

        <section className="geo-view__map" aria-label="Surface assay locations">
          <MiningMap />
        </section>
      </div>
    </main>
  </div>
);

export default GeoView;
