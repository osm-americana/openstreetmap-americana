"use strict";

// Common expressions
const highwaySelector = ["match", ["get", "class"]];
const baseFilter = [
  "all",
  ["in", ["get", "oneway"], ["literal", [1, -1]]],
  ["!=", ["get", "ramp"], 1],
  [
    "in",
    ["get", "class"],
    [
      "literal",
      [
        "motorway",
        "trunk",
        "primary",
        "secondary",
        "tertiary",
        "busway",
        "minor",
        "service",
        "track",
      ],
    ],
  ],
];

export const surface = {
  id: "oneway_surface",
  filter: [
    ...baseFilter,
    ["!", ["in", ["get", "brunnel"], ["literal", ["bridge", "tunnel"]]]],
  ],
  source: "openmaptiles",
  "source-layer": "transportation",
  type: "symbol",
  minzoom: 15,

  layout: {
    "icon-size": [
      "interpolate",
      ["exponential", 1.2],
      ["zoom"],
      15,
      [...highwaySelector, ["motorway", "trunk", "primary"], 0.5, 0.3],
      19,
      [
        ...highwaySelector,
        ["motorway", "trunk", "primary"],
        1,
        "secondary",
        0.8,
        0.6,
      ],
    ],
    "icon-image": [
      "match",
      ["get", "brunnel"],
      "tunnel",
      "oneway_black",
      [
        "match",
        ["get", "toll"],
        1,
        "oneway_black",
        [...highwaySelector, "motorway", "oneway_white", "oneway_black"],
      ],
    ],
    // oneway=-1 means traffic runs against the direction of the line geometry
    "icon-rotate": ["match", ["get", "oneway"], -1, 180, 0],
    visibility: "visible",
    "icon-padding": 2,
    "symbol-spacing": [
      "interpolate",
      ["exponential", 1.2],
      ["zoom"],
      15,
      75,
      19,
      300,
    ],
    "symbol-placement": "line",
    "icon-rotation-alignment": "map",
  },
  paint: {
    "icon-opacity": 0.5,
  },
};

export const tunnel = {
  ...surface,
  id: "oneway_tunnel",
  filter: [...baseFilter, ["==", ["get", "brunnel"], "tunnel"]],
  paint: {
    "icon-opacity": 0.2,
  },
};

export const bridge = {
  ...surface,
  id: "oneway_bridge",
  filter: [...baseFilter, ["==", ["get", "brunnel"], "bridge"]],
};
