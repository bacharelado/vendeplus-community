export const onRequestGet: PagesFunction = () =>
  Response.json(
    { status: "ok", service: "vendeplus-community" },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );