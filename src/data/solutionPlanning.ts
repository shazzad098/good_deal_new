export interface SolutionPlanning {
  application: string;
  inputs: string[];
  review: string;
}

export const solutionPlanning: Record<"electrical" | "fire" | "solar", Partial<Record<number, SolutionPlanning>>> = {
  electrical: {
    1: {
      application: "A lightning protection review makes sense for exposed buildings, roof-mounted equipment or sites with recurring surge-related damage. Treat the building, incoming services and sensitive equipment as one protection problem.",
      inputs: ["Site and roof drawings, with building heights", "Locations of rooftop equipment and incoming services", "Existing earthing or surge protection records"],
      review: "Confirm the design basis with the project engineer. Ask for the proposed protection layout, scope of earthing work and the test records that will document acceptance.",
    },
    2: {
      application: "Low-voltage panels distribute electricity to machines, lighting and building services. For a retrofit, the project also needs a way to fit the replacement into the available room and minimize interruption to essential loads.",
      inputs: ["Single-line diagram and existing panel nameplates", "Load schedule, supply details and planned expansion", "Panel-room dimensions and allowed shutdown window"],
      review: "Compare panel ratings, protection requirements and space allowances against the approved schedule. Confirm who will review the drawings and witness the agreed tests.",
    },
    3: {
      application: "Busbar trunking is worth evaluating along routes that serve many take-off points, such as a production floor or a multi-storey riser. It is also relevant where the future position of equipment may change.",
      inputs: ["Proposed route and orientation drawings", "Equipment loads and locations of take-off points", "Clearances around other services and planned spare capacity"],
      review: "Review route drawings, fitting and support details, planned access, and the proposed ratings with the electrical design team before ordering.",
    },
  },
  fire: {
    1: {
      application: "Use a design review at the beginning of a new project, a change of occupancy or a building extension. An early review gives the design team a chance to coordinate the fire strategy with the floor plans and building services.",
      inputs: ["Floor plans and intended building use", "Existing fire strategy or assessment, if available", "Proposed layout changes, hazards and project timeline"],
      review: "Agree which drawings and schedules will support the review, who signs off on the scope, and how revisions and unresolved items will be tracked.",
    },
    2: {
      application: "Alarm projects can range from replacing an ageing panel to extending detection into a new wing. Existing devices, cabling and interfaces affect what can be retained during the change.",
      inputs: ["Floor plans and use of each area", "Existing alarm panel details and current faults", "Systems that need to receive alarm signals"],
      review: "Review the proposed device schedule, areas of coverage, interface responsibilities and how alarm and fault responses will be demonstrated during acceptance.",
    },
    3: {
      application: "Suppression requirements vary with the hazard, occupancy, available space and water supply. A warehouse and an equipment room may need different approaches even if they share a building.",
      inputs: ["Layout and materials stored or used in each area", "Existing water supply and suppression records", "Operational constraints and critical equipment locations"],
      review: "Ask the project fire engineer to review the proposed system basis, equipment suitability, inspection access and the acceptance tests for the agreed hazards.",
    },
    4: {
      application: "An electrical safety review is useful after equipment changes, recurring surge damage, or alterations to a site’s incoming services. It draws together existing distribution, earthing and lightning protection information.",
      inputs: ["Electrical layout and single-line diagram", "Existing earthing and lightning protection test reports", "Recent faults or damage and equipment affected"],
      review: "Confirm which interfaces will be reviewed and which records the facility team will receive, including updated drawings and relevant earthing or continuity test results.",
    },
    5: {
      application: "Rated doors are specified at individual openings. Selection depends on where an opening sits in the building’s fire strategy, what frame and hardware work with the door, and how occupants use it.",
      inputs: ["Door schedule, opening dimensions and quantities", "Specified fire rating and location of each opening", "Frame, vision panel and hardware requirements"],
      review: "Review evidence for the door assembly, including the applicable label and compatible frame, glazing and hardware. Compare this against the approved door schedule.",
    },
    6: {
      application: "Commissioning is useful before handover and when major changes affect an existing installation. The purpose is to compare observed operation with agreed expectations and give the owner a record of what was demonstrated.",
      inputs: ["Approved and as-installed system drawings", "Equipment schedules and previously recorded results", "Access constraints and required test witnesses"],
      review: "Agree which scenarios are in scope, how results and open items will be recorded, and who will witness and accept any retests.",
    },
    7: {
      application: "An annual service agreement helps teams plan inspections, follow up on recurring faults and retain maintenance history. Start with an inventory and a realistic picture of access across the facility.",
      inputs: ["Equipment inventory and site locations", "Service logs and known faults", "Access hours and preferred reporting schedule"],
      review: "Check the assets covered, visit frequency, response arrangements, parts exclusions, and who will receive visit reports and escalation notices.",
    },
    8: {
      application: "Equipment supply can support a new project, an approved substitution or replacement of an existing component. The equipment schedule gives the supplier a basis for checking compatibility and documenting what will be delivered.",
      inputs: ["Item schedule with quantities and specification", "Existing make and model for replacement items", "Target delivery date, site and required paperwork"],
      review: "Compare model numbers, documented approvals, included accessories, lead times and warranty terms against the accepted quotation before issuing the order.",
    },
    9: {
      application: "Quality assurance links procurement, site inspection and handover. It is particularly useful when several contractors or suppliers contribute to one fire protection system and records need to stay traceable between teams.",
      inputs: ["Approved scope and project specifications", "Equipment submittals and installation records", "Inspection plan and named review responsibilities"],
      review: "Check how incoming items, deviations, corrective actions and final acceptance records will be traced to the relevant equipment and drawings.",
    },
  },
  solar: {
    1: {
      application: "Utility-scale PV projects depend on how a site can be connected and operated over time. Site access, available land and seasonal conditions matter alongside the proposed capacity and point of connection.",
      inputs: ["Site boundary, access and survey information", "Target capacity and grid connection details", "Land constraints, schedule and operating objectives"],
      review: "Compare the energy yield assumptions, connection scope, metering arrangements and responsibility for monitoring and maintenance.",
    },
    2: {
      application: "Industrial rooftop PV is a candidate where a facility has daytime electricity demand and usable roof space. Roof age, shade, access for maintenance and the building’s operating schedule influence the proposal.",
      inputs: ["Recent electricity bills and daytime demand information", "Roof drawings, photographs and roof condition", "Existing supply and intended interconnection"],
      review: "Review the roof assessment, expected annual generation, usable on-site energy, and the scope of connection and monitoring before comparing proposals.",
    },
    3: {
      application: "A battery may be considered for backup, demand management or storing solar generation. Identify the main objective first, since the power needed at a given moment and the duration it must be supplied are different inputs.",
      inputs: ["Priority loads and expected backup duration", "Load profile, outage history or peak demand pattern", "Existing solar, inverter and power supply details"],
      review: "Check the proposed operating modes, usable storage, inverter compatibility, warranty assumptions and the site provisions needed for operation and maintenance.",
    },
    4: {
      application: "A home PV proposal starts with electricity use and roof suitability. If backup matters, list the appliances that should continue to operate and consider how often outages occur and how long they last.",
      inputs: ["Recent power bills and household usage pattern", "Roof photographs and any known shading", "Appliances that require backup, if applicable"],
      review: "Compare the expected generation, inverter and optional battery scope, the responsibilities for utility coordination, and access for maintenance.",
    },
    5: {
      application: "A solar irrigation proposal should start from water demand and the characteristics of the supply source. Seasonal demand and the elevation difference between the source and delivery point help define the pump requirement.",
      inputs: ["Water source and seasonal availability", "Daily water requirement and irrigation schedule", "Available pump data, lift and delivery distance"],
      review: "Ask how the proposed pump and solar system fit the required water delivery across the season. Account for service access and any water storage in the scope.",
    },
    6: {
      application: "Floating PV can be considered where suitable water area is available. Water levels, wind exposure, other site uses and how equipment will be accessed from shore have a bearing on whether the approach is practical.",
      inputs: ["Waterbody boundaries and seasonal water levels", "Site uses, access points and known restrictions", "Nearby electrical connection and maintenance access"],
      review: "Check the engineering and access assumptions behind the floating support and anchoring concept, along with connection and ongoing inspection responsibilities.",
    },
    7: {
      application: "Building-integrated PV combines part of the building envelope with energy generation. It works best as a coordinated design question early in a project, when façade or roof details are still open to review.",
      inputs: ["Architectural elevations and locations being considered", "Glazing or envelope performance requirements", "Electrical loads and preferred connection location"],
      review: "Review daylight, weather protection, maintenance access and expected energy contribution with both the architect and the electrical design team.",
    },
    8: {
      application: "Solar carports combine a canopy, power generation and potentially EV charging. Parking geometry and vehicle turnover affect the layout, while planned charging use influences how the site should be supplied.",
      inputs: ["Parking layout and vehicle circulation", "Target charger count and expected charging hours", "Available electrical capacity and future expansion plans"],
      review: "Confirm structural and accessibility constraints, charger scope, grid capacity and who will operate and maintain charging and solar equipment.",
    },
    9: {
      application: "Energy monitoring can compare consumption by zone, track solar production and reveal when equipment deviates from expected performance. Decide which decisions the data should support before choosing what to measure.",
      inputs: ["Metering layout and available historical data", "Loads or systems to compare", "Reporting frequency and intended users"],
      review: "Review the metering scope, data export and retention needs, alert responsibilities and how baseline consumption will be established.",
    },
    10: {
      application: "A supervisory control and data acquisition system can provide a common operating view across equipment in a large or complex installation. A clear list of monitoring and control responsibilities helps define the scope.",
      inputs: ["Equipment inventory and available interfaces", "Required alarms, trends and reports", "Operator roles and site requirements for access and support"],
      review: "Agree operator permissions, alarm handling, interfaces and the acceptance scenarios before commissioning. Include documentation and training requirements in the project brief.",
    },
  },
};
