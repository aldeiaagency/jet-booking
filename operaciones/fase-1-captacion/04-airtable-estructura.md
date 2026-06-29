# Airtable - estructura Fase 1

Crear una base llamada `Jet Booking CRM`.

## Tabla: Leads

Campos:

- `Lead ID` - autonumber
- `Created at` - created time
- `Name` - single line text
- `Email` - email
- `Phone` - phone
- `Language` - single select: EN, ES, Other
- `Source Channel` - single select: Facebook Group, Telegram, WhatsApp, Instagram, LinkedIn, Website, Manual, Other
- `Source Detail` - single line text
- `UTM Campaign` - single line text
- `Origin` - single line text
- `Destination` - single line text
- `Travel Date` - date
- `Passengers` - number
- `Trip Type` - single select: One-way, Return, Multi-leg, Flexible
- `Interest Type` - single select: Full Charter, Empty Leg, Both, Unknown
- `Status` - single select: New, Needs Estimate, Estimate Sent, Wants Confirmation, Confirmation Requested, Won, Lost, Nurture
- `Newsletter Consent` - checkbox
- `Notes` - long text

## Tabla: Posts

Campos:

- `Post ID` - autonumber
- `Created at` - created time
- `Channel` - single select: Facebook Group, Telegram, WhatsApp, Instagram, LinkedIn, Other
- `Location` - single line text
- `Post Type` - single select: Estimate, Empty Leg, Educational, Reply, Partner
- `Copy` - long text
- `Link` - URL
- `UTM Source` - single line text
- `UTM Medium` - single line text
- `UTM Campaign` - single line text
- `Status` - single select: Draft, Ready, Published, Replied, Failed, Archived
- `Published URL` - URL
- `Published Date` - date
- `Clicks` - number
- `Leads` - number
- `Notes` - long text

## Tabla: Groups

Campos:

- `Group ID` - autonumber
- `Name` - single line text
- `URL` - URL
- `Platform` - single select: Facebook, Telegram, WhatsApp, LinkedIn, Other
- `Members` - number
- `Quality` - single select: High, Medium, Low, Unknown
- `Allows Links` - checkbox
- `Allows Commercial Posts` - checkbox
- `Allows Comments` - checkbox
- `Posting Frequency` - single select: Daily, Weekly, Monthly, Occasional, Unknown
- `Rules` - long text
- `Status` - single select: To Review, Approved, Test, Avoid, Blocked
- `Last Posted` - date
- `Notes` - long text

## Tabla: Empty Legs

Campos:

- `Empty Leg ID` - autonumber
- `Date` - date
- `From` - single line text
- `From Code` - single line text
- `To` - single line text
- `To Code` - single line text
- `Aircraft` - single line text
- `Seats` - number
- `Price` - currency or single line text
- `Currency` - single select: USD, GBP, EUR, Other
- `URL` - URL
- `Region` - single select: Europe, Americas, Asia, Other
- `Post Status` - single select: New, Drafted, Published, Expired, Ignored
- `Notes` - long text

## Tabla: Campaigns

Campos:

- `Campaign ID` - autonumber
- `Name` - single line text
- `Channel` - single select
- `Objective` - single select: Estimate, Empty Leg, Newsletter, Confirmation, Awareness
- `Offer` - single line text
- `CTA` - single line text
- `UTM Campaign` - single line text
- `Status` - single select: Draft, Active, Paused, Completed
- `Start Date` - date
- `End Date` - date
- `Notes` - long text

