export default {
  "code": "M02",
  "screens": [
    "S02-List",
    "S02-Form",
    "S02-Detail"
  ],
  "entity": "units",
  "idPrefix": "UNT",
  "sheetTab": "Units_Inventory",
  "group": "inventory",
  "fields": [
    {
      "key": "w_f1",
      "label": "W-F1-17",
      "type": "text",
      "required": false
    },
    {
      "key": "unit_code",
      "label": "Unit Code",
      "type": "text",
      "required": true
    },
    {
      "key": "unit_type",
      "label": "Unit Type",
      "type": "text",
      "required": true
    },
    {
      "key": "unit_price_yrs",
      "label": "Unit Price 5 Yrs",
      "type": "number",
      "required": false
    },
    {
      "key": "usd_unit_price_yrs",
      "label": "USD Unit Price 9 Yrs",
      "type": "number",
      "required": false
    },
    {
      "key": "validation_date_from",
      "label": "Validation Date From",
      "type": "date",
      "required": false
    },
    {
      "key": "commercial",
      "label": "Commercial?",
      "type": "text",
      "required": false
    },
    {
      "key": "grace_period_per_year",
      "label": "Grace Period per Year",
      "type": "text",
      "required": false
    },
    {
      "key": "max_parking_slots",
      "label": "Max Parking Slots",
      "type": "text",
      "required": false
    },
    {
      "key": "block_reason",
      "label": "Block Reason",
      "type": "text",
      "required": true
    },
    {
      "key": "blocked_by",
      "label": "Blocked By",
      "type": "text",
      "required": false
    },
    {
      "key": "blocked_on",
      "label": "Blocked On",
      "type": "text",
      "required": false
    },
    {
      "key": "zone",
      "label": "Zone",
      "type": "text",
      "required": false
    },
    {
      "key": "first_floor_area",
      "label": "First Floor Area",
      "type": "number",
      "required": false
    },
    {
      "key": "allowable_height",
      "label": "Allowable Height",
      "type": "text",
      "required": false
    },
    {
      "key": "master_plan_annex",
      "label": "Master Plan Annex",
      "type": "text",
      "required": false
    },
    {
      "key": "unit_layout_annex",
      "label": "Unit Layout Annex",
      "type": "text",
      "required": false
    },
    {
      "key": "city",
      "label": "City",
      "type": "text",
      "required": false
    },
    {
      "key": "bathrooms",
      "label": "Bathrooms",
      "type": "text",
      "required": false
    },
    {
      "key": "phase",
      "label": "Phase",
      "type": "text",
      "required": false
    },
    {
      "key": "arabic_floor",
      "label": "Arabic Floor",
      "type": "text",
      "required": false
    },
    {
      "key": "plot_type",
      "label": "Plot Type",
      "type": "text",
      "required": false
    },
    {
      "key": "finishing",
      "label": "Finishing",
      "type": "text",
      "required": false
    },
    {
      "key": "storage_original_price",
      "label": "Storage Original Price",
      "type": "number",
      "required": false
    },
    {
      "key": "land_area",
      "label": "Land Area",
      "type": "number",
      "required": true
    },
    {
      "key": "outdoor_area",
      "label": "Outdoor Area",
      "type": "number",
      "required": false
    },
    {
      "key": "covered_terrace_area",
      "label": "Covered Terrace Area",
      "type": "number",
      "required": false
    },
    {
      "key": "roof_area",
      "label": "Roof Area",
      "type": "number",
      "required": false
    },
    {
      "key": "total_area",
      "label": "Total Area",
      "type": "number",
      "required": false
    },
    {
      "key": "indoor_price_per_meter",
      "label": "Indoor Price per Meter",
      "type": "number",
      "required": false
    },
    {
      "key": "sellable_area_w_porch",
      "label": "Sellable Area w Porch",
      "type": "number",
      "required": false
    },
    {
      "key": "garden_area",
      "label": "Garden Area",
      "type": "number",
      "required": false
    }
  ],
  "statuses": {
    "Active": "Active",
    "Inactive": "Inactive"
  },
  "transitions": [],
  "views": {
    "list": {
      "columns": [
        {
          "key": "w_f1",
          "label": "W-F1-17",
          "width": 1
        },
        {
          "key": "unit_code",
          "label": "Unit Code",
          "width": 1
        },
        {
          "key": "unit_type",
          "label": "Unit Type",
          "width": 1
        },
        {
          "key": "unit_price_yrs",
          "label": "Unit Price 5 Yrs",
          "width": 1
        },
        {
          "key": "usd_unit_price_yrs",
          "label": "USD Unit Price 9 Yrs",
          "width": 1
        },
        {
          "key": "validation_date_from",
          "label": "Validation Date From",
          "width": 1
        }
      ],
      "filters": [],
      "kpis": [],
      "kanbanBy": null
    },
    "detail": {
      "tabs": [
        {
          "key": "overview",
          "label": "Overview",
          "fields": [
            "w_f1",
            "unit_code",
            "unit_type",
            "unit_price_yrs",
            "usd_unit_price_yrs",
            "validation_date_from",
            "commercial",
            "grace_period_per_year",
            "max_parking_slots",
            "block_reason",
            "blocked_by",
            "blocked_on",
            "zone",
            "first_floor_area",
            "allowable_height",
            "master_plan_annex",
            "unit_layout_annex",
            "city",
            "bathrooms",
            "phase",
            "arabic_floor",
            "plot_type",
            "finishing",
            "storage_original_price",
            "land_area",
            "outdoor_area",
            "covered_terrace_area",
            "roof_area",
            "total_area",
            "indoor_price_per_meter",
            "sellable_area_w_porch",
            "garden_area"
          ]
        }
      ]
    }
  },
  "rbac": {
    "Admin": {
      "create": true,
      "read": true,
      "update": true,
      "delete": true,
      "approve": true,
      "export": true,
      "fields": {
        "hidden": [],
        "readonly": []
      }
    }
  },
  "hooks": {},
  "requirements": [
    "REQ-2-023",
    "REQ-2-024",
    "REQ-2-025",
    "REQ-2-026",
    "REQ-2-027",
    "REQ-2-028",
    "REQ-2-029",
    "REQ-2-030",
    "REQ-2-031",
    "REQ-2-032",
    "REQ-2-033",
    "REQ-2-034",
    "REQ-2-035",
    "REQ-2-036",
    "REQ-2-037",
    "REQ-2-038",
    "REQ-2-039",
    "REQ-2-040",
    "REQ-2-041",
    "REQ-2-042"
  ]
};
