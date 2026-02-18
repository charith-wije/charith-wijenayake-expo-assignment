import * as yup from "yup";

const required = (label: string) =>
  yup.string().trim().required(`${label} is required`);

export const personSchema = yup.object({
  name: required("Name"),
  height: required("Height"),
  mass: required("Mass"),
  hair_color: required("Hair color"),
  skin_color: required("Skin color"),
  eye_color: required("Eye color"),
  birth_year: required("Birth year"),
  gender: required("Gender"),
  homeworld: required("Homeworld"),
});

export const starshipSchema = yup.object({
  name: required("Name"),
  model: required("Model"),
  manufacturer: required("Manufacturer"),
  cost_in_credits: required("Cost in credits"),
  length: required("Length"),
  max_atmosphering_speed: required("Max atmosphering speed"),
  crew: required("Crew"),
  passengers: required("Passengers"),
  cargo_capacity: required("Cargo capacity"),
  consumables: required("Consumables"),
  hyperdrive_rating: required("Hyperdrive rating"),
  MGLT: required("MGLT"),
  starship_class: required("Starship class"),
});

export type PersonFormValues = yup.InferType<typeof personSchema>;
export type StarshipFormValues = yup.InferType<typeof starshipSchema>;
