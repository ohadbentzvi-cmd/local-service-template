#!/usr/bin/env bash
# =============================================================
# Local Service Template — Quick Setup Script
# Run: chmod +x setup.sh && ./setup.sh
# =============================================================

set -e

GREEN='\033[0;32m'
ORANGE='\033[0;33m'
BLUE='\033[0;34m'
RESET='\033[0m'

echo ""
echo -e "${BLUE}╔══════════════════════════════════════════════╗${RESET}"
echo -e "${BLUE}║   Local Service Site — Quick Setup           ║${RESET}"
echo -e "${BLUE}╚══════════════════════════════════════════════╝${RESET}"
echo ""
echo "This will update src/config.ts with your business info."
echo "You can re-run this at any time to change values."
echo ""

# Helper: prompt with default
ask() {
  local prompt="$1"
  local default="$2"
  local var_name="$3"
  read -rp "$prompt [${default}]: " value
  eval "$var_name=\"${value:-$default}\""
}

echo -e "${ORANGE}── Business Info ──────────────────────────────${RESET}"
ask "Business name (full)"           "Your Business LLC"   BIZ_NAME
ask "Short name (nav/headings)"      "Your Business"       BIZ_SHORT
ask "City"                           "Charlottesville"     BIZ_CITY
ask "State (2 letters)"             "VA"                  BIZ_STATE
ask "Website URL (no trailing /)"   "https://www.yourbusiness.com" BIZ_URL

echo ""
echo -e "${ORANGE}── Contact ────────────────────────────────────${RESET}"
ask "Phone (displayed)"             "(555) 000-0000"      BIZ_PHONE
ask "Phone (E.164, e.g. +15550000)" "+15550000000"        BIZ_PHONE_E164
ask "Email"                         "hello@yourbusiness.com" BIZ_EMAIL

echo ""
echo -e "${ORANGE}── Integrations ───────────────────────────────${RESET}"
ask "Web3Forms key (from web3forms.com)" "YOUR_WEB3FORMS_KEY" WEB3_KEY

echo ""
echo -e "${ORANGE}── Schema Type ────────────────────────────────${RESET}"
echo "  Options: LocalBusiness, MovingCompany, Plumber, HomeAndConstructionBusiness, etc."
ask "Schema @type" "LocalBusiness" SCHEMA_TYPE

# Escape for sed
escape() { printf '%s' "$1" | sed 's/[\/&]/\\&/g'; }

CONFIG_FILE="src/config.ts"

sed -i.bak \
  -e "s/name: 'Your Business LLC'/name: '$(escape "$BIZ_NAME")'/" \
  -e "s/shortName: 'Your Business'/shortName: '$(escape "$BIZ_SHORT")'/" \
  -e "s/city: 'Your City'/city: '$(escape "$BIZ_CITY")'/" \
  -e "s/state: 'VA'/state: '$(escape "$BIZ_STATE")'/" \
  -e "s|url: 'https://www.yourbusiness.com'|url: '$(escape "$BIZ_URL")'|" \
  -e "s/phone: '(555) 000-0000'/phone: '$(escape "$BIZ_PHONE")'/" \
  -e "s/phoneE164: '+15550000000'/phoneE164: '$(escape "$BIZ_PHONE_E164")'/" \
  -e "s/email: 'hello@yourbusiness.com'/email: '$(escape "$BIZ_EMAIL")'/" \
  -e "s/web3formsKey: 'YOUR_WEB3FORMS_KEY'/web3formsKey: '$(escape "$WEB3_KEY")'/" \
  -e "s/schemaType: 'LocalBusiness'/schemaType: '$(escape "$SCHEMA_TYPE")'/" \
  "$CONFIG_FILE"

rm -f "${CONFIG_FILE}.bak"

echo ""
echo -e "${GREEN}✓ src/config.ts updated!${RESET}"
echo ""
echo "Next steps:"
echo "  1. Review and complete src/config.ts (hero copy, services, FAQs, etc.)"
echo "  2. Drop images into public/images/"
echo "  3. npm install && npm run dev"
echo "  4. Edit src/pages/ to add/remove pages"
echo "  5. npm run build → deploy to Vercel or Railway"
echo ""
echo -e "${BLUE}Happy building! 🚀${RESET}"
echo ""
