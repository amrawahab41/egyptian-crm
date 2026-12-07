export default {
  "code": "M08",
  "screens": [
    "S08-List",
    "S08-Form",
    "S08-Detail"
  ],
  "entity": "customers",
  "idPrefix": "CUS",
  "sheetTab": "Customers",
  "group": "customers",
  "fields": [
    {
      "key": "name",
      "label": "Name",
      "type": "text",
      "required": true
    },
    {
      "key": "status_reason",
      "label": "Status Reason",
      "type": "select",
      "required": false
    },
    {
      "key": "customer",
      "label": "Customer",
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
      "key": "due_date",
      "label": "Due Date",
      "type": "date",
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
          "key": "name",
          "label": "Name",
          "width": 1
        },
        {
          "key": "status_reason",
          "label": "Status Reason",
          "width": 1
        },
        {
          "key": "customer",
          "label": "Customer",
          "width": 1
        },
        {
          "key": "created_on",
          "label": "Created On",
          "width": 1
        },
        {
          "key": "due_date",
          "label": "Due Date",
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
            "name",
            "status_reason",
            "customer",
            "created_on",
            "due_date"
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
    "REQ-8-224",
    "REQ-8-225",
    "REQ-8-226",
    "REQ-8-227",
    "REQ-8-228",
    "REQ-8-229",
    "REQ-8-230",
    "REQ-8-231",
    "REQ-8-232",
    "REQ-8-233",
    "REQ-8-234",
    "REQ-8-235",
    "REQ-8-236",
    "REQ-8-237",
    "REQ-8-238",
    "REQ-8-239",
    "REQ-8-240",
    "REQ-8-241",
    "REQ-8-242",
    "REQ-8-243"
  ]
};
