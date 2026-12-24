/**
 * CityMETER · Shophouse for Rent — what belongs to this dataset. Everything else in js/ is the code of the demo kind (a
 * register of listings by district, carried from CityMETER · Office) and reads its words from here.
 */

/**
 * Identity and vocabulary. `key` is the dataset's name in the address (`d=`), a proposal until the dataset registry
 * declares it. The words name what a row is — a listing, never a building — and what an amount is: the amount a listing
 * asks on the day it was checked, never a contract, a transaction or a valuation.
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
  medianTh: "ค่ากลางค่าเช่าที่ขอ",
  medianEn: "median asking rent",
  otherPriceTh: "ราคาขายที่ขอ",
  otherPriceEn: "asking sale price",
  otherUnitTh: "บาท",
  otherUnitEn: "THB",
  signTh: "ป้ายให้เช่า",
  signEn: "for-rent sign",
  questionTh: "อาคารพาณิชย์ให้เช่าที่ทีมวิจัยพบ อยู่อำเภอไหน และขอค่าเช่าเท่าไร",
  questionEn: "Where are the shophouses advertised for rent that the research team found, and what rent do they ask?",
});

/**
 * The area context the overview and a district read from CityMETER · Administrative Area (js/trend-view.js): people in
 * the civil register, by month. Context for the area — never a number of tenants, buyers or customers.
 */
export const CONTEXT = Object.freeze({"kind": "pack", "measure": "population", "th": "คนในทะเบียนราษฎร", "en": "People in the civil register", "sourceTh": "ทะเบียนราษฎร (CityMETER production)", "sourceEn": "civil register (CityMETER production)", "path": "../administrativearea/data/trend/population-pack/<CODE>.json"});
