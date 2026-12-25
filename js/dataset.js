/**
 * CityMETER · Shophouse for Rent — what belongs to this dataset. Everything else in js/ is the code of the demo kind (a
 * register of listings by district, carried from CityMETER · Office) and reads its words from here.
 */

/**
 * Identity and vocabulary. `key` is the dataset's name in the address (`d=`), a proposal until the dataset registry
 * declares it. The words name what a row is — a listing, never a building — and what an amount is: the amount a listing
 * asks, never a contract, a transaction or a valuation. `price…` is the whole amount of a listing; `perUnit…` and
 * `unitPrice…` the amount divided by the units (คูหา) it is asked for, the measure every area and listing is compared by.
 */
export const DATASET = Object.freeze({
  key: "shophouseRent",
  nameEn: "Shophouse for Rent",
  nameTh: "อาคารพาณิชย์ให้เช่า",
  offer: "rent",
  registryId: "research.TH.shophouse_for_rent",
  repository: "https://github.com/montri-th/shophouserent",
  nounTh: "ประกาศให้เช่า",
  nounEn: "rental listing",
  nounEnPlural: "rental listings",
  priceTh: "ค่าเช่าที่ขอ",
  priceEn: "asking rent",
  priceShortTh: "ค่าเช่า",
  priceShortEn: "Rent",
  priceUnitTh: "บาท/เดือน",
  priceUnitEn: "THB/month",
  pricePerTh: "/เดือน",
  pricePerEn: "/month",
  perUnitTh: "บาท/เดือน/คูหา",
  perUnitEn: "THB/month per unit",
  unitPriceTh: "ค่าเช่าที่ขอต่อคูหา",
  unitPriceEn: "asking rent per unit",
  medianTh: "ค่ากลางค่าเช่าที่ขอต่อคูหา",
  medianEn: "median asking rent per unit",
  otherPriceTh: "ราคาขายที่ขอ",
  otherPriceEn: "asking sale price",
  otherUnitTh: "บาท",
  otherUnitEn: "THB",
  signTh: "ป้ายให้เช่า",
  signEn: "for-rent sign",
  questionTh: "อาคารพาณิชย์ให้เช่าแต่ละเมือง ขอค่าเช่าเดือนละเท่าไรต่อคูหา",
  questionEn: "What monthly rent per unit do shophouse listings ask, town by town?",
});

/**
 * The area context the overview and a district read from CityMETER · Administrative Area (js/trend-view.js): people in
 * the civil register, by month. Context for the area — never a number of tenants, buyers or customers.
 */
export const CONTEXT = Object.freeze({"kind": "pack", "measure": "population", "th": "คนในทะเบียนราษฎร", "en": "People in the civil register", "sourceTh": "ทะเบียนราษฎร (CityMETER production)", "sourceEn": "civil register (CityMETER production)", "path": "../administrativearea/data/trend/population-pack/<CODE>.json"});
