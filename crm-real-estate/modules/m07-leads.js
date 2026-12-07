export default {
  "code": "M07",
  "screens": [
    "S07-List",
    "S07-Form",
    "S07-Detail"
  ],
  "entity": "leads",
  "idPrefix": "LD",
  "sheetTab": "Leads",
  "group": "sales",
  "fields": [
    {
      "key": "new_uw_lead",
      "label": "New UW Lead",
      "type": "text",
      "required": false
    },
    {
      "key": "name",
      "label": "Name",
      "type": "text",
      "required": true
    },
    {
      "key": "source",
      "label": "Source",
      "type": "text",
      "required": true
    },
    {
      "key": "source_type",
      "label": "Source Type",
      "type": "text",
      "required": false
    },
    {
      "key": "followup_date",
      "label": "FollowUp Date",
      "type": "date",
      "required": false
    },
    {
      "key": "interested_project",
      "label": "Interested Project",
      "type": "text",
      "required": true
    },
    {
      "key": "interested_project_2",
      "label": "Interested Project 2",
      "type": "text",
      "required": false
    },
    {
      "key": "lead_status",
      "label": "Lead Status",
      "type": "select",
      "required": false
    },
    {
      "key": "team",
      "label": "Team",
      "type": "text",
      "required": true
    },
    {
      "key": "is_sales",
      "label": "Is Sales",
      "type": "text",
      "required": false
    },
    {
      "key": "first_selected_unit",
      "label": "First Selected Unit",
      "type": "text",
      "required": false
    },
    {
      "key": "second_selected_unit",
      "label": "Second Selected Unit",
      "type": "text",
      "required": false
    },
    {
      "key": "side_notes",
      "label": "Side Notes",
      "type": "text",
      "required": false
    },
    {
      "key": "lead_code",
      "label": "Lead Code",
      "type": "text",
      "required": false
    },
    {
      "key": "mobile",
      "label": "Mobile",
      "type": "phone",
      "required": true
    },
    {
      "key": "mobile_2",
      "label": "Mobile 3",
      "type": "phone",
      "required": false
    },
    {
      "key": "national_id",
      "label": "National ID",
      "type": "text",
      "required": true
    },
    {
      "key": "issue_date",
      "label": "Issue date",
      "type": "date",
      "required": false
    },
    {
      "key": "home_address",
      "label": "Home Address",
      "type": "text",
      "required": true
    },
    {
      "key": "employer",
      "label": "Employer",
      "type": "text",
      "required": false
    },
    {
      "key": "position",
      "label": "Position",
      "type": "text",
      "required": false
    },
    {
      "key": "place_of_issue",
      "label": "Place of Issue",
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
      "key": "ahmed_ali_site_tour",
      "label": "Ahmed Ali — Site Tour",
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
          "key": "new_uw_lead",
          "label": "New UW Lead",
          "width": 1
        },
        {
          "key": "name",
          "label": "Name",
          "width": 1
        },
        {
          "key": "source",
          "label": "Source",
          "width": 1
        },
        {
          "key": "source_type",
          "label": "Source Type",
          "width": 1
        },
        {
          "key": "followup_date",
          "label": "FollowUp Date",
          "width": 1
        },
        {
          "key": "interested_project",
          "label": "Interested Project",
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
            "new_uw_lead",
            "name",
            "source",
            "source_type",
            "followup_date",
            "interested_project",
            "interested_project_2",
            "lead_status",
            "team",
            "is_sales",
            "first_selected_unit",
            "second_selected_unit",
            "side_notes",
            "lead_code",
            "mobile",
            "mobile_2",
            "national_id",
            "issue_date",
            "home_address",
            "employer",
            "position",
            "place_of_issue",
            "customer",
            "ahmed_ali_site_tour"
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
    "REQ-7-187",
    "REQ-7-188",
    "REQ-7-189",
    "REQ-7-190",
    "REQ-7-191",
    "REQ-7-192",
    "REQ-7-193",
    "REQ-7-194",
    "REQ-7-195",
    "REQ-7-196",
    "REQ-7-197",
    "REQ-7-198",
    "REQ-7-199",
    "REQ-7-200",
    "REQ-7-201",
    "REQ-7-202",
    "REQ-7-203",
    "REQ-7-204",
    "REQ-7-205",
    "REQ-7-206"
  ]
};
