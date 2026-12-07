export default {
  "code": "M06",
  "screens": [
    "S06-List",
    "S06-Form",
    "S06-Detail"
  ],
  "entity": "call_logs",
  "idPrefix": "CL",
  "sheetTab": "Call_Logs",
  "group": "sales",
  "fields": [
    {
      "key": "call",
      "label": "CALL-2026-08841",
      "type": "text",
      "required": false
    },
    {
      "key": "call_no",
      "label": "Call No.",
      "type": "text",
      "required": false
    },
    {
      "key": "direction",
      "label": "Direction",
      "type": "text",
      "required": false
    },
    {
      "key": "call_type",
      "label": "Call Type",
      "type": "text",
      "required": false
    },
    {
      "key": "ivr_path",
      "label": "IVR Path",
      "type": "text",
      "required": false
    },
    {
      "key": "dialer_campaign",
      "label": "Dialer Campaign",
      "type": "text",
      "required": false
    },
    {
      "key": "timestamp",
      "label": "Timestamp",
      "type": "text",
      "required": false
    },
    {
      "key": "duration",
      "label": "Duration",
      "type": "text",
      "required": false
    },
    {
      "key": "agent_id",
      "label": "Agent ID",
      "type": "text",
      "required": false
    },
    {
      "key": "screen_popup",
      "label": "Screen Popup",
      "type": "text",
      "required": false
    },
    {
      "key": "customer",
      "label": "Customer",
      "type": "text",
      "required": false
    },
    {
      "key": "lead",
      "label": "Lead",
      "type": "text",
      "required": false
    },
    {
      "key": "ticket",
      "label": "Ticket",
      "type": "text",
      "required": false
    },
    {
      "key": "notes_outcome_code",
      "label": "Notes / Outcome Code",
      "type": "text",
      "required": false
    },
    {
      "key": "call_transferred_to",
      "label": "Call Transferred To",
      "type": "text",
      "required": false
    },
    {
      "key": "complaint_severity",
      "label": "Complaint Severity",
      "type": "text",
      "required": false
    },
    {
      "key": "complaint_sla",
      "label": "Complaint SLA",
      "type": "text",
      "required": false
    },
    {
      "key": "lead_status_updated",
      "label": "Lead Status Updated",
      "type": "date",
      "required": false
    },
    {
      "key": "call_direction",
      "label": "Call Direction",
      "type": "text",
      "required": false
    },
    {
      "key": "queue",
      "label": "Queue",
      "type": "text",
      "required": false
    },
    {
      "key": "agent",
      "label": "Agent",
      "type": "text",
      "required": false
    },
    {
      "key": "talk_duration",
      "label": "Talk Duration",
      "type": "text",
      "required": false
    },
    {
      "key": "hold_duration",
      "label": "Hold Duration",
      "type": "text",
      "required": false
    },
    {
      "key": "wrap_up_time",
      "label": "Wrap-up Time",
      "type": "text",
      "required": false
    },
    {
      "key": "disposition_code",
      "label": "Disposition Code",
      "type": "text",
      "required": false
    },
    {
      "key": "callback_required",
      "label": "Callback Required",
      "type": "text",
      "required": false
    },
    {
      "key": "callback_date",
      "label": "Callback Date",
      "type": "date",
      "required": false
    },
    {
      "key": "abandoned",
      "label": "Abandoned",
      "type": "text",
      "required": false
    },
    {
      "key": "first_response_time",
      "label": "First Response Time",
      "type": "text",
      "required": false
    },
    {
      "key": "owner",
      "label": "Owner",
      "type": "text",
      "required": true
    },
    {
      "key": "owning_business_unit",
      "label": "Owning Business Unit",
      "type": "text",
      "required": false
    },
    {
      "key": "owner_team",
      "label": "Owner Team",
      "type": "text",
      "required": false
    },
    {
      "key": "created_on",
      "label": "Created On",
      "type": "text",
      "required": false
    },
    {
      "key": "created_by",
      "label": "Created By",
      "type": "text",
      "required": false
    },
    {
      "key": "modified_on",
      "label": "Modified On",
      "type": "text",
      "required": false
    },
    {
      "key": "modified_by",
      "label": "Modified By",
      "type": "text",
      "required": false
    },
    {
      "key": "currency",
      "label": "Currency",
      "type": "text",
      "required": false
    },
    {
      "key": "exchange_rate",
      "label": "Exchange Rate",
      "type": "text",
      "required": false
    },
    {
      "key": "status",
      "label": "Status",
      "type": "select",
      "required": false
    },
    {
      "key": "status_reason",
      "label": "Status Reason",
      "type": "select",
      "required": false
    },
    {
      "key": "import_sequence_number",
      "label": "Import Sequence Number",
      "type": "text",
      "required": false
    },
    {
      "key": "time_zone_rule_version_number",
      "label": "Time Zone Rule Version Number",
      "type": "text",
      "required": false
    },
    {
      "key": "utc_conversion_time_zone_code",
      "label": "UTC Conversion Time Zone Code",
      "type": "text",
      "required": false
    },
    {
      "key": "version_number",
      "label": "Version Number",
      "type": "text",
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
          "key": "call",
          "label": "CALL-2026-08841",
          "width": 1
        },
        {
          "key": "call_no",
          "label": "Call No.",
          "width": 1
        },
        {
          "key": "direction",
          "label": "Direction",
          "width": 1
        },
        {
          "key": "call_type",
          "label": "Call Type",
          "width": 1
        },
        {
          "key": "ivr_path",
          "label": "IVR Path",
          "width": 1
        },
        {
          "key": "dialer_campaign",
          "label": "Dialer Campaign",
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
            "call",
            "call_no",
            "direction",
            "call_type",
            "ivr_path",
            "dialer_campaign",
            "timestamp",
            "duration",
            "agent_id",
            "screen_popup",
            "customer",
            "lead",
            "ticket",
            "notes_outcome_code",
            "call_transferred_to",
            "complaint_severity",
            "complaint_sla",
            "lead_status_updated",
            "call_direction",
            "queue",
            "agent",
            "talk_duration",
            "hold_duration",
            "wrap_up_time",
            "disposition_code",
            "callback_required",
            "callback_date",
            "abandoned",
            "first_response_time",
            "owner",
            "owning_business_unit",
            "owner_team",
            "created_on",
            "created_by",
            "modified_on",
            "modified_by",
            "currency",
            "exchange_rate",
            "status",
            "status_reason",
            "import_sequence_number",
            "time_zone_rule_version_number",
            "utc_conversion_time_zone_code",
            "version_number"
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
    "REQ-6-153",
    "REQ-6-154",
    "REQ-6-155",
    "REQ-6-156",
    "REQ-6-157",
    "REQ-6-158",
    "REQ-6-159",
    "REQ-6-160",
    "REQ-6-161",
    "REQ-6-162",
    "REQ-6-163",
    "REQ-6-164",
    "REQ-6-165",
    "REQ-6-166",
    "REQ-6-167",
    "REQ-6-168",
    "REQ-6-169",
    "REQ-6-170",
    "REQ-6-171",
    "REQ-6-172"
  ]
};
