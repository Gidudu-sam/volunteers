class MikroTikAdapter {
  async authorize(session) {
    return {
      adapter: "mikrotik",
      status: "authorized",
      sessionId: session.id
    };
  }
}

class RadiusAdapter {
  async authorize(session) {
    return {
      adapter: "radius",
      status: "authorized",
      sessionId: session.id
    };
  }
}

function createHotspotAdapter(provider) {
  if (provider === "radius") {
    return new RadiusAdapter();
  }

  return new MikroTikAdapter();
}

module.exports = { createHotspotAdapter };
