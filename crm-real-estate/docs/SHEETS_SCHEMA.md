# Google Sheets Sync Schema (SHEETS_SCHEMA)

Source of truth for tab/column definitions used by the Sheets sync adapter. System columns are present on every tab. Business columns are derived from the Excel form fields (Compliance_Matrix_Enhanced_FINAL_v13.xlsx) and refined per module phase.

System columns (all tabs): id, version, created_at, created_by, updated_at, updated_by, is_deleted, deleted_at, deleted_by

## Tabs

### Companies

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | company_name_en | string |
| 11 | company_name_ar | string |
| 12 | commercial_registration_cr | string |
| 13 | tax_id | string |
| 14 | capital | number |
| 15 | registered_address | string |
| 16 | parent_company | string |
| 17 | subsidiary_name | string |
| 18 | subsidiary_cr | string |
| 19 | subsidiary_tax_id | string |
| 20 | ownership | string |
| 21 | shareholder_name | string |
| 22 | shareholder_type | string |
| 23 | bank_name | string |
| 24 | bank_account_iban | string |
| 25 | ownership_validation_total | string |
| 26 | developer | string |
| 27 | start_date | datetime |
| 28 | location | string |
| 29 | land_no | string |
| 30 | sequence | string |
| 31 | department | string |
| 32 | income_account | string |
| 33 | bank_account | string |
| 34 | expense_account | string |
| 35 | accounts_receivable_ar | string |
| 36 | accounts_payable_ap | string |
| 37 | accruals | string |
| 38 | work_in_progress_wip | string |
| 39 | unit_creditors | string |
| 40 | liabilities | string |
| 41 | journal | string |
| 42 | mandatory_fields_per_role | string |
| 43 | field_visibility_per_role | string |
| 44 | legal_form | string |
| 45 | fiscal_year_start | string |
| 46 | vat_trn | string |
| 47 | website | string |
| 48 | industry | string |
| 49 | land_area_feddan | number |
| 50 | master_plan_file | string |
| 51 | owner | string |
| 52 | owning_business_unit | string |
| 53 | owner_team | string |
| 54 | created_on | datetime |
| 55 | modified_on | datetime |
| 56 | modified_by | string |
| 57 | currency | string |
| 58 | exchange_rate | string |
| 59 | status | string |
| 60 | status_reason | string |
| 61 | import_sequence_number | string |
| 62 | version_number | string |

### Projects

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | project_name_en | string |
| 11 | project_name_ar | string |
| 12 | project_type | string |
| 13 | project_inventory_link | string |
| 14 | project_leasing_link | string |
| 15 | project_code | string |
| 16 | launch_date | datetime |
| 17 | project_status | string |

### Phases_Zones

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | time_zone_rule_version_number | string |
| 11 | utc_conversion_time_zone_code | string |

### Units_Inventory

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | w_f1 | string |
| 11 | unit_code | string |
| 12 | unit_type | string |
| 13 | unit_price_5_yrs | number |
| 14 | usd_unit_price_9_yrs | number |
| 15 | validation_date_from | datetime |
| 16 | commercial | string |
| 17 | grace_period_per_year | string |
| 18 | max_parking_slots | string |
| 19 | block_reason | string |
| 20 | blocked_by | string |
| 21 | blocked_on | datetime |
| 22 | zone | string |
| 23 | first_floor_area | number |
| 24 | allowable_height | string |
| 25 | master_plan_annex | string |
| 26 | unit_layout_annex | string |
| 27 | city | string |
| 28 | bathrooms | string |
| 29 | phase | string |
| 30 | arabic_floor | string |
| 31 | plot_type | string |
| 32 | finishing | string |
| 33 | storage_original_price | number |
| 34 | land_area | number |
| 35 | outdoor_area | number |
| 36 | covered_terrace_area | number |
| 37 | roof_area | number |
| 38 | total_area | number |
| 39 | indoor_price_per_meter | number |
| 40 | sellable_area_w_porch | number |
| 41 | garden_area | number |

### Price_Lists

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |

### Price_Offers

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |

### Fees_Master

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | fee | string |
| 11 | project | string |
| 12 | fee_group | string |
| 13 | percentage | number |
| 14 | basis | string |
| 15 | ledger | string |
| 16 | account | string |
| 17 | is_overridden | string |
| 18 | override | string |
| 19 | override_audit_log | string |
| 20 | customize | string |
| 21 | internal_approval_to_post | string |
| 22 | financial_event | string |
| 23 | calculated_fee | string |
| 24 | journal_posted | string |
| 25 | reconciliation | string |
| 26 | bank_transfer_number | string |
| 27 | uniqueness_check | string |
| 28 | save_blocked_on_duplicate | string |
| 29 | late_fee | string |
| 30 | grace_days | string |
| 31 | penalty_journal | string |
| 32 | overdue_trigger | string |
| 33 | gl_account_ar | string |
| 34 | cost_center | string |
| 35 | collection_method | string |
| 36 | receipt_number | string |
| 37 | due_date_basis | datetime |
| 38 | refund_processing_days | string |
| 39 | waived_by | string |
| 40 | waiver_approval | string |
| 41 | owner | string |
| 42 | owning_business_unit | string |
| 43 | owner_team | string |
| 44 | created_on | datetime |
| 45 | modified_on | datetime |
| 46 | modified_by | string |
| 47 | currency | string |
| 48 | exchange_rate | string |
| 49 | status | string |
| 50 | status_reason | string |
| 51 | import_sequence_number | string |
| 52 | time_zone_rule_version_number | string |
| 53 | utc_conversion_time_zone_code | string |
| 54 | version_number | string |

### Settlements

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | settlement_status | string |

### Payment_Plans

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | name | string |
| 11 | years | string |
| 12 | months | string |
| 13 | payment_interval | string |
| 14 | maintenance | string |
| 15 | percentage | number |
| 16 | months_after_previous_first_dp_is_at_contract_signing | string |
| 17 | repeat_count | string |
| 18 | custom_offset | string |
| 19 | specific_date_month_offset | datetime |
| 20 | date | datetime |
| 21 | start_interval | string |
| 22 | end_interval | string |
| 23 | auto_calculate | string |
| 24 | total_used_remaining | string |
| 25 | interval_number | string |
| 26 | custom_months_offset | string |
| 27 | payment_plan_preview | string |
| 28 | field | string |

### Installments_Schedule

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |

### Rescheduling_Requests

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |

### Campaigns

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | cmp | string |
| 11 | campaign_name | string |
| 12 | project | string |
| 13 | target_units | string |
| 14 | start_date | datetime |
| 15 | end_date | datetime |
| 16 | budget | string |
| 17 | responsible_team | string |
| 18 | starting_price | number |
| 19 | increment | string |
| 20 | duration | string |
| 21 | participants | string |
| 22 | campaign_budget | string |
| 23 | actual_spend | string |
| 24 | project_budget | string |
| 25 | supplier_invoice | string |
| 26 | leads_generated | string |
| 27 | conversion | string |
| 28 | cost_per_lead | string |
| 29 | sales | string |
| 30 | marketing | string |
| 31 | finance | string |
| 32 | ceo_activation | string |
| 33 | workflow_stage | string |
| 34 | rejection_return | string |
| 35 | campaign_code | string |
| 36 | channel | string |
| 37 | cost_per_lead_cpl | string |
| 38 | roi | string |
| 39 | winner_confirmation | string |
| 40 | owner | string |
| 41 | owning_business_unit | string |
| 42 | owner_team | string |
| 43 | created_on | datetime |
| 44 | modified_on | datetime |
| 45 | modified_by | string |
| 46 | currency | string |
| 47 | exchange_rate | string |
| 48 | status | string |
| 49 | status_reason | string |
| 50 | import_sequence_number | string |
| 51 | time_zone_rule_version_number | string |
| 52 | utc_conversion_time_zone_code | string |
| 53 | version_number | string |

### Auctions_Bids

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | auction_units | string |
| 11 | auction_deposit_amount | number |
| 12 | bid_increment | string |

### Call_Logs

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | call | string |
| 11 | call_no | string |
| 12 | direction | string |
| 13 | call_type | string |
| 14 | ivr_path | string |
| 15 | dialer_campaign | string |
| 16 | timestamp | string |
| 17 | duration | string |
| 18 | agent_id | string |
| 19 | screen_popup | string |
| 20 | customer | string |
| 21 | lead | string |
| 22 | ticket | string |
| 23 | notes_outcome_code | string |
| 24 | call_transferred_to | string |
| 25 | complaint_severity | string |
| 26 | complaint_sla | string |
| 27 | lead_status_updated | datetime |
| 28 | call_direction | string |
| 29 | queue | string |
| 30 | agent | string |
| 31 | talk_duration | string |
| 32 | hold_duration | string |
| 33 | wrap_up_time | string |
| 34 | disposition_code | string |
| 35 | callback_required | string |
| 36 | callback_date | datetime |
| 37 | abandoned | string |
| 38 | first_response_time | string |
| 39 | owner | string |
| 40 | owning_business_unit | string |
| 41 | owner_team | string |
| 42 | created_on | datetime |
| 43 | modified_on | datetime |
| 44 | modified_by | string |
| 45 | currency | string |
| 46 | exchange_rate | string |
| 47 | status | string |
| 48 | status_reason | string |
| 49 | import_sequence_number | string |
| 50 | time_zone_rule_version_number | string |
| 51 | utc_conversion_time_zone_code | string |
| 52 | version_number | string |

### Call_Scripts_Queues

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |

### Leads

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | new_uw_lead | string |
| 11 | name | string |
| 12 | source | string |
| 13 | source_type | string |
| 14 | interested_project | string |
| 15 | interested_project_2 | string |
| 16 | lead_status | string |
| 17 | team | string |
| 18 | is_sales | string |
| 19 | first_selected_unit | string |
| 20 | second_selected_unit | string |
| 21 | side_notes | string |
| 22 | lead_code | string |
| 23 | mobile | string |
| 24 | mobile_3 | string |
| 25 | national_id | string |
| 26 | issue_date | datetime |
| 27 | home_address | string |
| 28 | employer | string |
| 29 | position | string |
| 30 | place_of_issue | string |
| 31 | customer | string |
| 32 | ahmed_ali_site_tour | string |

### Lead_Activities

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | followup_date | datetime |

### Lead_Routing_Rules

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |

### Customers

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | name | string |
| 11 | status_reason | string |
| 12 | customer | string |
| 13 | created_on | datetime |
| 14 | due_date | datetime |

### Customer_Co_Buyers_Parties

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |

### EOI_Requests

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | eoi | string |
| 11 | eoi_number | string |
| 12 | originating_lead | string |
| 13 | customer | string |
| 14 | project | string |
| 15 | phase | string |
| 16 | unit_type_subtype | string |
| 17 | area | number |
| 18 | no_of_eois | string |
| 19 | multi_eoi_type | string |
| 20 | eoi_type | string |
| 21 | min_deposit_by_project | string |
| 22 | min_deposit_by_phase | string |
| 23 | min_deposit_by_type | string |
| 24 | min_deposit_by_area | number |
| 25 | rules_limits | string |
| 26 | max_eois | string |
| 27 | reserved | string |
| 28 | used | string |
| 29 | available_max_reserved_used | string |
| 30 | min_amount | number |
| 31 | paid_amount | number |
| 32 | payment_valid | string |
| 33 | receipt_no | string |
| 34 | payment_date | datetime |
| 35 | sales_approval | string |
| 36 | operations_approval | string |
| 37 | finance_approval | string |
| 38 | workflow_stage | string |
| 39 | action | string |
| 40 | transferred_amount | number |
| 41 | eoi_date | datetime |
| 42 | expiry_date | datetime |
| 43 | preferred_floor | string |
| 44 | preferred_view | string |
| 45 | sales_agent | string |
| 46 | source | string |
| 47 | conversion_status | string |
| 48 | cancellation_reason | string |
| 49 | owner | string |
| 50 | owning_business_unit | string |
| 51 | owner_team | string |
| 52 | created_on | datetime |
| 53 | modified_on | datetime |
| 54 | modified_by | string |
| 55 | currency | string |
| 56 | exchange_rate | string |
| 57 | status | string |
| 58 | status_reason | string |
| 59 | import_sequence_number | string |
| 60 | time_zone_rule_version_number | string |
| 61 | utc_conversion_time_zone_code | string |
| 62 | version_number | string |

### EOI_Allocations

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |

### Hold_Requests

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | hr | string |
| 11 | hold_no | string |
| 12 | initiated_from | string |
| 13 | customer | string |
| 14 | lead | string |
| 15 | project_phase | string |
| 16 | paid_eoi_amount | number |
| 17 | unit | string |
| 18 | plan_type | string |
| 19 | plan | string |
| 20 | holding_receipt_mandatory | string |
| 21 | bank_details | string |
| 22 | unit_price_before_discount | number |
| 23 | unit_price_after_discount | number |
| 24 | discount | string |
| 25 | holding_min | string |
| 26 | total_paid_eoi_hold | string |
| 27 | hold_type | string |
| 28 | hold_duration | string |
| 29 | custom_expiry | string |
| 30 | expiration_date_calc | datetime |
| 31 | auto_unhold | string |
| 32 | price_lock | number |
| 33 | operations_approval | string |
| 34 | sales_approval | string |
| 35 | ar_finance_approval | string |
| 36 | workflow_stage | string |
| 37 | hold_reason | string |
| 38 | holding_receipt_no | string |
| 39 | received_by | string |
| 40 | extension_count | string |
| 41 | max_extension_days | string |
| 42 | hold_released_on | datetime |
| 43 | owner | string |
| 44 | owning_business_unit | string |
| 45 | owner_team | string |
| 46 | created_on | datetime |
| 47 | modified_on | datetime |
| 48 | modified_by | string |
| 49 | currency | string |
| 50 | exchange_rate | string |
| 51 | status | string |
| 52 | status_reason | string |
| 53 | import_sequence_number | string |
| 54 | time_zone_rule_version_number | string |
| 55 | utc_conversion_time_zone_code | string |
| 56 | version_number | string |

### Bookings

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | book | string |
| 11 | booking_code | string |
| 12 | sales_person | string |
| 13 | booking_date | datetime |
| 14 | manager | string |
| 15 | director | string |
| 16 | hold_request | string |
| 17 | eoi | string |
| 18 | unit | string |
| 19 | project | string |
| 20 | customer | string |
| 21 | lead_name | string |
| 22 | broker | string |
| 23 | broker_agent | string |
| 24 | sales_office | string |
| 25 | status_reason | string |
| 26 | receipt_total_value | string |
| 27 | expiration_date_calc | datetime |
| 28 | sent_to_approval | string |
| 29 | manager_approved_on | datetime |
| 30 | director_approved_on | datetime |
| 31 | sent_to_finance | string |
| 32 | finance_approved_on | datetime |
| 33 | cancel | string |
| 34 | cancel_approved | string |
| 35 | pay | string |
| 36 | mahmoud_ahmed_abdelsalam | string |
| 37 | rcpt | string |
| 38 | ahmed_mohsen | string |
| 39 | nouran_ashraf | string |

### Reservations

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | res | string |
| 11 | reservation_date | datetime |
| 12 | project | string |
| 13 | unit | string |
| 14 | unit_type_sold | string |
| 15 | eoi | string |
| 16 | down_payment_amt | string |
| 17 | installment_amount | number |
| 18 | sales_person | string |
| 19 | reservation_type | string |
| 20 | status_revert_to | string |
| 21 | customer | string |
| 22 | broker | string |
| 23 | broker_agent | string |
| 24 | remaining_down_pay | string |
| 25 | reservation_director | string |
| 26 | booking_amount | number |
| 27 | validate | datetime |
| 28 | old_reservation | string |
| 29 | source | string |
| 30 | source_type | string |
| 31 | walkin_location | string |
| 32 | cancel | string |
| 33 | cancel_reason | string |
| 34 | cancellation_date | datetime |
| 35 | payment_total | string |
| 36 | actual_receipt | string |
| 37 | replacement_total | string |
| 38 | collected_amount | number |
| 39 | overseas | string |
| 40 | legal_action | string |
| 41 | ready_to_sign_on | datetime |
| 42 | mahmoud_ahmed_abdelsalam | string |
| 43 | res_dp | string |
| 44 | ahmed_mohsen | string |
| 45 | nouran_ashraf | string |

### Contracts

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | con | string |
| 11 | name | string |
| 12 | contract_date | datetime |
| 13 | combined_stakeholder | string |
| 14 | approve | string |
| 15 | contract_director | string |
| 16 | contract_delivery_date | datetime |
| 17 | delivery_date | datetime |
| 18 | grace_duration | string |
| 19 | contract_garden_area | number |
| 20 | legal_case | string |
| 21 | sent_to_finance | string |
| 22 | sent_to_owner | string |
| 23 | sent_to_partner | string |
| 24 | sent_overseas | string |
| 25 | contract_sign_status | string |
| 26 | sent_to_dc | string |
| 27 | hold_reason | string |
| 28 | broker_claim_on | datetime |
| 29 | incentive_claim_on | datetime |
| 30 | remaining_commission | string |
| 31 | mahmoud_ahmed_abdelsalam | string |
| 32 | ahmed_mohsen | string |
| 33 | nouran_ashraf | string |
| 34 | rcpt | string |
| 35 | nada_samir | string |
| 36 | sherif_rasmy | string |
| 37 | contract_pdf | string |
| 38 | broker_claim | string |
| 39 | commission_calc | string |

### Contract_Signoffs

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |

### Cancellations_Refunds

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | can | string |
| 11 | cancellation_no | string |
| 12 | request_type | string |
| 13 | ticket | string |
| 14 | customer | string |
| 15 | unit | string |
| 16 | cancellation_reason | string |
| 17 | cancellation_form | string |
| 18 | fee_default | string |
| 19 | fee_editable | string |
| 20 | fee_amount | number |
| 21 | total_paid | string |
| 22 | refund_amount_paid_fee | number |
| 23 | refund_status | string |
| 24 | down_payment_collected | string |
| 25 | down_payment_bounced | string |
| 26 | penalty | string |
| 27 | penalty_amount | number |
| 28 | crm_stage | string |
| 29 | hos_approval | string |
| 30 | operations_approval | string |
| 31 | finance_approval | string |
| 32 | workflow_stage | string |
| 33 | unit_status_after_cancel | string |
| 34 | repriced | number |
| 35 | release_date | datetime |
| 36 | request_channel | string |
| 37 | cancellation_date | datetime |
| 38 | documents_complete | string |
| 39 | refund_method | string |
| 40 | refund_reference | string |
| 41 | sla_days | string |
| 42 | refunded_on | datetime |
| 43 | owner | string |
| 44 | owning_business_unit | string |
| 45 | owner_team | string |
| 46 | created_on | datetime |
| 47 | modified_on | datetime |
| 48 | modified_by | string |
| 49 | currency | string |
| 50 | exchange_rate | string |
| 51 | status | string |
| 52 | status_reason | string |
| 53 | import_sequence_number | string |
| 54 | time_zone_rule_version_number | string |
| 55 | utc_conversion_time_zone_code | string |
| 56 | version_number | string |

### Terminations_Legal

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | trm | string |
| 11 | termination_no | string |
| 12 | customer | string |
| 13 | unit | string |
| 14 | contract | string |
| 15 | past_due_amount | number |
| 16 | overdue_days | string |
| 17 | penalty | string |
| 18 | unit_status | string |
| 19 | sent_to_legal_dept | string |
| 20 | legal_action | string |
| 21 | termination_notice | string |
| 22 | legal_case_no | string |
| 23 | unit_status_after_payment | string |
| 24 | repriced_from_blocked | number |
| 25 | repriced_to | number |
| 26 | refund_after_penalties | string |
| 27 | termination_date | datetime |
| 28 | notice_served | string |
| 29 | outstanding_installments | string |
| 30 | restructure_offered | string |
| 31 | legal_firm | string |
| 32 | case_number | string |
| 33 | court_date | datetime |
| 34 | owner | string |
| 35 | owning_business_unit | string |
| 36 | owner_team | string |
| 37 | created_on | datetime |
| 38 | modified_on | datetime |
| 39 | modified_by | string |
| 40 | currency | string |
| 41 | exchange_rate | string |
| 42 | status | string |
| 43 | status_reason | string |
| 44 | import_sequence_number | string |
| 45 | time_zone_rule_version_number | string |
| 46 | utc_conversion_time_zone_code | string |
| 47 | version_number | string |

### Ownership_Transfers

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | own | string |
| 11 | transfer_no | string |
| 12 | initiated_from | string |
| 13 | old_customer | string |
| 14 | new_customer | string |
| 15 | unit | string |
| 16 | customer_action | string |
| 17 | transfer_fee | string |
| 18 | transfer_fee_basis | string |
| 19 | wallet_handling | string |
| 20 | cheque_replacement | string |
| 21 | cheque_retention | string |
| 22 | new_cheque_total | string |
| 23 | maintenance_diff | string |
| 24 | delivery_date_update | datetime |
| 25 | ownership_docs_printed | string |
| 26 | annexes_printed | string |
| 27 | transfer_date | datetime |
| 28 | buyer_national_id | string |
| 29 | assignment_deed | string |
| 30 | notary | string |
| 31 | existing_owner_approval | string |
| 32 | owner | string |
| 33 | owning_business_unit | string |
| 34 | owner_team | string |
| 35 | created_on | datetime |
| 36 | modified_on | datetime |
| 37 | modified_by | string |
| 38 | currency | string |
| 39 | exchange_rate | string |
| 40 | status | string |
| 41 | status_reason | string |
| 42 | import_sequence_number | string |
| 43 | time_zone_rule_version_number | string |
| 44 | utc_conversion_time_zone_code | string |
| 45 | version_number | string |

### Unit_Relocations

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | rel | string |
| 11 | relocation_no | string |
| 12 | open_ticket | string |
| 13 | old_unit | string |
| 14 | new_unit | string |
| 15 | old_area_type | number |
| 16 | new_area_type | number |
| 17 | old_price | number |
| 18 | new_price | number |
| 19 | configuration_pdf | string |
| 20 | sales_head_approval | string |
| 21 | finance_approval | string |
| 22 | ceo_approval | string |
| 23 | rejection_reason | string |
| 24 | workflow_stage | string |
| 25 | old_ref | string |
| 26 | reserved_new_unit_linked_to_old_ref | string |
| 27 | paid_amount_transferred | number |
| 28 | revised_payment_schedule | string |
| 29 | difference_to_pay | string |
| 30 | new_reservation_form | string |
| 31 | relocation_form | string |
| 32 | payment_schedule | string |
| 33 | attachments | string |
| 34 | requested_on | datetime |
| 35 | preferred_project | string |
| 36 | price_difference | number |
| 37 | relocation_fee | string |
| 38 | effective_date | datetime |
| 39 | owner | string |
| 40 | owning_business_unit | string |
| 41 | owner_team | string |
| 42 | created_on | datetime |
| 43 | modified_on | datetime |
| 44 | modified_by | string |
| 45 | currency | string |
| 46 | exchange_rate | string |
| 47 | status | string |
| 48 | status_reason | string |
| 49 | import_sequence_number | string |
| 50 | time_zone_rule_version_number | string |
| 51 | utc_conversion_time_zone_code | string |
| 52 | version_number | string |

### Unit_Upgrades

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | upg | string |
| 11 | upgrade_no | string |
| 12 | open_ticket | string |
| 13 | old_unit | string |
| 14 | new_unit | string |
| 15 | old_price | number |
| 16 | new_price | number |
| 17 | upgrade_fees | string |
| 18 | config_pdf | string |
| 19 | sales_approval | string |
| 20 | finance_approval | string |
| 21 | customer_service_approval | string |
| 22 | rejection_reason | string |
| 23 | workflow_stage | string |
| 24 | old_ref | string |
| 25 | reserved_new_unit_linked_to_old_ref | string |
| 26 | paid_amount_transferred_as_down_payment | number |
| 27 | revised_schedule | string |
| 28 | checks_recalled | string |
| 29 | new_checks_submitted | string |
| 30 | upgrade_date | datetime |
| 31 | additional_area_sqm | number |
| 32 | new_unit_price | number |
| 33 | difference_collected | string |
| 34 | effective_date | datetime |
| 35 | owner | string |
| 36 | owning_business_unit | string |
| 37 | owner_team | string |
| 38 | created_on | datetime |
| 39 | modified_on | datetime |
| 40 | modified_by | string |
| 41 | currency | string |
| 42 | exchange_rate | string |
| 43 | status | string |
| 44 | status_reason | string |
| 45 | import_sequence_number | string |
| 46 | time_zone_rule_version_number | string |
| 47 | utc_conversion_time_zone_code | string |
| 48 | version_number | string |

### Unit_Downgrades

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | dwn | string |
| 11 | downgrade_no | string |
| 12 | open_ticket | string |
| 13 | old_unit | string |
| 14 | new_unit | string |
| 15 | old_price | number |
| 16 | new_price | number |
| 17 | downgrade_fees | string |
| 18 | config_pdf | string |
| 19 | sales_approval | string |
| 20 | finance_approval | string |
| 21 | directors_approval | string |
| 22 | cfo_approval | string |
| 23 | workflow_stage | string |
| 24 | old_ref | string |
| 25 | paid_amount_transferred | number |
| 26 | less_fees | string |
| 27 | maintenance_difference | string |
| 28 | net_transfer | string |
| 29 | revised_schedule | string |
| 30 | downgrade_date | datetime |
| 31 | reduced_area_sqm | number |
| 32 | new_unit_price | number |
| 33 | credit_note | string |
| 34 | effective_date | datetime |
| 35 | owner | string |
| 36 | owning_business_unit | string |
| 37 | owner_team | string |
| 38 | created_on | datetime |
| 39 | modified_on | datetime |
| 40 | modified_by | string |
| 41 | currency | string |
| 42 | exchange_rate | string |
| 43 | status | string |
| 44 | status_reason | string |
| 45 | import_sequence_number | string |
| 46 | time_zone_rule_version_number | string |
| 47 | utc_conversion_time_zone_code | string |
| 48 | version_number | string |

### Unit_Consolidations

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | con | string |
| 11 | consolidation_no | string |
| 12 | same_owner_first_degree_relative | string |
| 13 | source_unit_1 | string |
| 14 | source_unit_2 | string |
| 15 | target_unit | string |
| 16 | merging_limit_max_2 | string |
| 17 | paid_on_unit_1 | string |
| 18 | paid_on_unit_2 | string |
| 19 | total_paid | string |
| 20 | dues_on_target | string |
| 21 | difference_to_pay | string |
| 22 | target_unit_free_of_penalties | string |
| 23 | consolidation_fee_rule | string |
| 24 | consolidation_fee | string |
| 25 | bulk_deals_discount_recalculated | string |
| 26 | no_early_payment_discounts | string |
| 27 | cancellation_after_merging | string |
| 28 | unit_1_status | string |
| 29 | unit_2_status | string |
| 30 | target_unit_status | string |
| 31 | consolidation_date | datetime |
| 32 | retained_contract | string |
| 33 | cancelled_contract | string |
| 34 | new_unit | string |
| 35 | difference_amount | number |
| 36 | owner | string |
| 37 | owning_business_unit | string |
| 38 | owner_team | string |
| 39 | created_on | datetime |
| 40 | modified_on | datetime |
| 41 | modified_by | string |
| 42 | currency | string |
| 43 | exchange_rate | string |
| 44 | status | string |
| 45 | status_reason | string |
| 46 | import_sequence_number | string |
| 47 | time_zone_rule_version_number | string |
| 48 | utc_conversion_time_zone_code | string |
| 49 | version_number | string |

### Reinstatements

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | rei | string |
| 11 | reinstatement_no | string |
| 12 | original_contract | string |
| 13 | unused_cancellation_fee | string |
| 14 | fee_flag | string |
| 15 | eligibility_period | string |
| 16 | minimum_value_reusable | string |
| 17 | cancellation_value | string |
| 18 | reuse_selection | string |
| 19 | new_unit | string |
| 20 | new_price | number |
| 21 | fees_applied | string |
| 22 | down_payment | string |
| 23 | marked_as | string |
| 24 | references_old_contracts | string |
| 25 | customer_service | string |
| 26 | finance | string |
| 27 | ceo | string |
| 28 | workflow_stage | string |
| 29 | reinstatement_date | datetime |
| 30 | reused_fee_amount | number |
| 31 | new_contract_value | string |
| 32 | approved_by | string |
| 33 | owner | string |
| 34 | owning_business_unit | string |
| 35 | owner_team | string |
| 36 | created_on | datetime |
| 37 | modified_on | datetime |
| 38 | modified_by | string |
| 39 | currency | string |
| 40 | exchange_rate | string |
| 41 | status | string |
| 42 | status_reason | string |
| 43 | import_sequence_number | string |
| 44 | time_zone_rule_version_number | string |
| 45 | utc_conversion_time_zone_code | string |
| 46 | version_number | string |

### Brokers

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | a_to_z | string |
| 11 | name | string |
| 12 | code | string |
| 13 | email | string |
| 14 | commercial_register | string |
| 15 | commercial_register_governorate | string |
| 16 | broker_signer | string |
| 17 | contact_person | string |
| 18 | tax_contact_name | string |
| 19 | owner | string |
| 20 | sr_manager | string |
| 21 | manager | string |
| 22 | director | string |
| 23 | parent_broker | string |
| 24 | accept_cil | string |
| 25 | a_to_z_cil | string |
| 26 | a_to_z_call_center | string |
| 27 | a_to_z_walkin | string |

### Broker_Contracts

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | bc | string |

### Sales_Commissions

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | com | string |
| 11 | contract | string |
| 12 | sales_person | string |
| 13 | split | string |
| 14 | second_sales_person | string |
| 15 | second_split | string |
| 16 | sales_swap | string |
| 17 | sales_swap_approvals | string |
| 18 | commission_type | string |
| 19 | base_rate | string |
| 20 | source_rate | string |
| 21 | target_multiplier | string |
| 22 | payment_terms | string |
| 23 | exceptions | string |
| 24 | sales_layer | string |
| 25 | manager_layer | string |
| 26 | director_layer | string |
| 27 | head_of_sales_layer | string |
| 28 | target_achievement | string |
| 29 | rate_adjustment | string |
| 30 | restriction_resignation | string |
| 31 | restriction_contract_unsigned | string |
| 32 | restriction_down_payment_not_collected | string |
| 33 | forfeiture | string |
| 34 | final_price | number |
| 35 | eligible_amount_collected | number |
| 36 | commission_base | string |
| 37 | gross_commission | string |
| 38 | total_paid | string |
| 39 | sales_ops | string |
| 40 | manager | string |
| 41 | director | string |
| 42 | finance | string |
| 43 | hr | string |
| 44 | workflow_stage | string |
| 45 | commission_period | string |
| 46 | invoice_no | string |
| 47 | payment_date | datetime |
| 48 | tax_withholding | string |
| 49 | net_payable | string |
| 50 | adjustment_reason | string |
| 51 | owner | string |
| 52 | owning_business_unit | string |
| 53 | owner_team | string |
| 54 | created_on | datetime |
| 55 | modified_on | datetime |
| 56 | modified_by | string |
| 57 | currency | string |
| 58 | exchange_rate | string |
| 59 | status | string |
| 60 | status_reason | string |
| 61 | import_sequence_number | string |
| 62 | utc_conversion_time_zone_code | string |
| 63 | version_number | string |

### Commission_Tiers_Rules

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | probation_rules | string |
| 11 | time_zone_rule_version_number | string |

### Leases

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | mou | string |
| 11 | tenant | string |
| 12 | screening_status | string |
| 13 | mall_name | string |
| 14 | leasable_area | number |
| 15 | occupancy | string |
| 16 | gop | string |
| 17 | cash_flow | string |
| 18 | rental_unit | string |
| 19 | rent_price_m | number |
| 20 | maintenance | string |
| 21 | unit_status | string |
| 22 | reservation_contract_date | datetime |
| 23 | trade_name | string |
| 24 | permitted_use | string |
| 25 | lease_term | string |
| 26 | handover_date | datetime |
| 27 | rent_commencement | string |
| 28 | fit_out_period | string |
| 29 | charges | string |
| 30 | status_workflow | string |
| 31 | basic_rent | string |
| 32 | percentage_rent | number |
| 33 | cafc | string |
| 34 | utilities | string |
| 35 | deposits | string |
| 36 | guarantees | string |
| 37 | penalties | string |
| 38 | damages | string |
| 39 | early_termination | string |
| 40 | vat | string |
| 41 | insurance | string |
| 42 | licensing | string |
| 43 | lease_start | string |
| 44 | lease_end | string |
| 45 | escalation_annual | string |
| 46 | security_deposit | string |
| 47 | renewal_option | string |
| 48 | penalty | string |
| 49 | rent_due_day | string |
| 50 | payment_frequency | string |
| 51 | tenant_contact | string |
| 52 | owning_business_unit | string |
| 53 | created_on | datetime |
| 54 | modified_on | datetime |
| 55 | modified_by | string |
| 56 | currency | string |
| 57 | exchange_rate | string |
| 58 | status | string |
| 59 | status_reason | string |
| 60 | import_sequence_number | string |
| 61 | time_zone_rule_version_number | string |
| 62 | utc_conversion_time_zone_code | string |
| 63 | version_number | string |

### Owner_ROI_Payouts

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | leasing_lead_owner | string |
| 11 | owner_payout_account | string |
| 12 | owner | string |
| 13 | owner_team | string |

### Service_Tickets

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | tk | string |
| 11 | ticket_no | string |
| 12 | ticket_type | string |
| 13 | customer | string |
| 14 | unit_details | string |
| 15 | financial_info | string |
| 16 | pdf_generation | string |
| 17 | status | string |
| 18 | status_history | string |
| 19 | reopen_count | string |
| 20 | assigned_team | string |
| 21 | sla_due_date | datetime |
| 22 | escalation_level | string |
| 23 | audit_trail | string |
| 24 | unit_status_impact | string |
| 25 | linked_reservation_contract | string |
| 26 | financial_amount | number |
| 27 | finance_notification | string |
| 28 | legal_escalation | string |
| 29 | journal_entry | string |
| 30 | channel | string |
| 31 | category | string |
| 32 | priority | string |
| 33 | opened_by | string |
| 34 | first_response_time | string |
| 35 | resolved_by | string |
| 36 | resolution_notes | string |
| 37 | reopened_count | string |
| 38 | owner | string |
| 39 | owning_business_unit | string |
| 40 | owner_team | string |
| 41 | created_on | datetime |
| 42 | modified_on | datetime |
| 43 | modified_by | string |
| 44 | currency | string |
| 45 | exchange_rate | string |
| 46 | status_reason | string |
| 47 | import_sequence_number | string |
| 48 | time_zone_rule_version_number | string |
| 49 | utc_conversion_time_zone_code | string |
| 50 | version_number | string |

### Ticket_Comments

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |

### System_Settings

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | cfg | string |
| 11 | key | string |
| 12 | request_change | string |
| 13 | impact_check | string |
| 14 | escalation_over_financial_limit | string |
| 15 | publish_with_effective_date | datetime |
| 16 | status | string |
| 17 | queue | string |
| 18 | due_date | datetime |
| 19 | sla | string |
| 20 | reminder | string |
| 21 | escalation | string |
| 22 | closure_result | string |
| 23 | fee | string |
| 24 | company | string |
| 25 | gl_account | string |
| 26 | journal | string |
| 27 | project | string |
| 28 | phase | string |
| 29 | type | string |
| 30 | deposit_tier | string |
| 31 | who_can_change | string |
| 32 | financial_limit_for_escalation | string |
| 33 | rollback | string |
| 34 | config_version | string |
| 35 | change_ticket | string |
| 36 | effective_date | datetime |
| 37 | changed_by | string |
| 38 | rollback_plan | string |
| 39 | owning_business_unit | string |
| 40 | created_on | datetime |
| 41 | modified_on | datetime |
| 42 | modified_by | string |
| 43 | currency | string |
| 44 | exchange_rate | string |
| 45 | status_reason | string |
| 46 | import_sequence_number | string |
| 47 | time_zone_rule_version_number | string |
| 48 | utc_conversion_time_zone_code | string |
| 49 | version_number | string |

### Approval_Workflows

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | owner_approval | string |
| 11 | approval_reference | string |

### Tasks

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | assigned_task | string |

### Users

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | owner | string |
| 11 | owner_team | string |

### Roles_Permissions

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |

### Audit_Log

| # | Column | Type |
|---|---|---|
| 1 | id | string/number |
| 2 | version | string/number |
| 3 | created_at | datetime |
| 4 | created_by | string |
| 5 | updated_at | datetime |
| 6 | updated_by | datetime |
| 7 | is_deleted | boolean |
| 8 | deleted_at | datetime |
| 9 | deleted_by | string |
| 10 | audit_trail | string |
