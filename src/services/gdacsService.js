const GDACS_API =
  "https://www.gdacs.org/gdacsapi/api/events/geteventlist/EVENTS4APP";

export async function fetchGdacsEvents() {
  const response = await fetch(GDACS_API);

  if (!response.ok) {
    throw new Error(`GDACS API error: ${response.status}`);
  }

  const data = await response.json();

  return data.features.map((feature) => {
    const properties = feature.properties;
    const [longitude, latitude] = feature.geometry.coordinates;

    return {
      id: properties.eventid,
      type: properties.eventtype,
      name: properties.name || properties.eventname,
      latitude,
      longitude,
      alertLevel: properties.alertlevel,
      alertScore: properties.alertscore,
      severity: properties.severitydata?.severity ?? null,
      severityText: properties.severitydata?.severitytext ?? null,
      severityUnit: properties.severitydata?.severityunit ?? null,
      startDate: properties.fromdate,
      endDate: properties.todate,
      modifiedDate: properties.datemodified,
      source: properties.source,
      country: properties.country,
      isCurrent: properties.iscurrent === "true",
    };
  });
}
