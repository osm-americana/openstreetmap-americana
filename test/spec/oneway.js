"use strict";

import { expect } from "chai";
import {
  featureFilter,
  expression,
  latest,
} from "@maplibre/maplibre-gl-style-spec";
import * as oneway from "../../src/layer/oneway";
import { bridgeSpacer } from "../../src/layer/transportation_label";

function feature(properties) {
  return { type: 2, properties, geometry: [] };
}

function matches(layer, properties) {
  return featureFilter(layer.filter, "layers[0].filter").filter(
    { zoom: 16 },
    feature({ class: "minor", ...properties })
  );
}

function iconRotate(properties) {
  const result = expression.createPropertyExpression(
    oneway.surface.layout["icon-rotate"],
    "layers[0].layout.icon-rotate",
    latest.layout_symbol["icon-rotate"]
  );
  expect(result.result).to.equal("success");
  return result.value.evaluate({ zoom: 16 }, feature(properties));
}

describe("oneway arrows", () => {
  it("are drawn for oneway=1 and oneway=-1 but not for two-way roads", () => {
    expect(matches(oneway.surface, { oneway: 1 })).to.equal(true);
    expect(matches(oneway.surface, { oneway: -1 })).to.equal(true);
    expect(matches(oneway.surface, { oneway: 0 })).to.equal(false);
    expect(matches(oneway.surface, {})).to.equal(false);
  });

  it("are drawn on bridges and in tunnels with oneway=-1", () => {
    expect(matches(oneway.bridge, { oneway: -1, brunnel: "bridge" })).to.equal(
      true
    );
    expect(matches(oneway.tunnel, { oneway: -1, brunnel: "tunnel" })).to.equal(
      true
    );
  });

  it("are not drawn on ramps", () => {
    expect(matches(oneway.surface, { oneway: -1, ramp: 1 })).to.equal(false);
  });

  it("point along the line for oneway=1 and against it for oneway=-1", () => {
    expect(iconRotate({ oneway: 1 })).to.equal(0);
    expect(iconRotate({ oneway: -1 })).to.equal(180);
  });

  it("replace the bridge spacer for both directions", () => {
    const spacer = (properties) =>
      featureFilter(bridgeSpacer.filter, "layers[0].filter").filter(
        { zoom: 16 },
        {
          type: 2,
          properties: { brunnel: "bridge", ...properties },
          geometry: [],
        }
      );
    expect(spacer({})).to.equal(true);
    expect(spacer({ oneway: 0 })).to.equal(true);
    expect(spacer({ oneway: 1 })).to.equal(false);
    expect(spacer({ oneway: -1 })).to.equal(false);
  });
});
