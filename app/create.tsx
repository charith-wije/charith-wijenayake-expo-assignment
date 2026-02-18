import { useQueryClient } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ValidationError } from "yup";

import { Text } from "@/components/Themed";
import { useColorScheme } from "@/components/useColorScheme";
import { useCreatedItems } from "@/context/CreatedItemsContext";
import { createItemDummy } from "@/services/api";
import type { Person, Starship } from "@/types/swapi";
import { personSchema, starshipSchema } from "@/validation/createSchema";

export default function CreateScreen() {
  const { type } = useLocalSearchParams<{ type?: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();
  const { addPerson, addStarship } = useCreatedItems();
  const isPeople = type !== "starships";

  const [name, setName] = useState("");
  const [height, setHeight] = useState("");
  const [mass, setMass] = useState("");
  const [hairColor, setHairColor] = useState("");
  const [skinColor, setSkinColor] = useState("");
  const [eyeColor, setEyeColor] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [gender, setGender] = useState("");
  const [homeworld, setHomeworld] = useState("");

  const [model, setModel] = useState("");
  const [manufacturer, setManufacturer] = useState("");
  const [costInCredits, setCostInCredits] = useState("");
  const [length, setLength] = useState("");
  const [maxAtmospheringSpeed, setMaxAtmospheringSpeed] = useState("");
  const [crew, setCrew] = useState("");
  const [passengers, setPassengers] = useState("");
  const [cargoCapacity, setCargoCapacity] = useState("");
  const [consumables, setConsumables] = useState("");
  const [hyperdriveRating, setHyperdriveRating] = useState("");
  const [mglt, setMglt] = useState("");
  const [starshipClass, setStarshipClass] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function clearError(key: string) {
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const inputStyle = [
    styles.input,
    isDark
      ? { backgroundColor: "#2c2c2e", color: "#fff" }
      : { backgroundColor: "#e1e1eb" },
  ];
  const placeholderColor = isDark ? "#999" : "#666";

  function orDefault(val: string, fallback: string) {
    return val.trim() || fallback;
  }

  async function handleSubmit() {
    setErrors({});
    if (isPeople) {
      const formValues = {
        name: name.trim(),
        height: height.trim(),
        mass: mass.trim(),
        hair_color: hairColor.trim(),
        skin_color: skinColor.trim(),
        eye_color: eyeColor.trim(),
        birth_year: birthYear.trim(),
        gender: gender.trim(),
        homeworld: homeworld.trim(),
      };
      try {
        await personSchema.validate(formValues, { abortEarly: false });
      } catch (err) {
        if (err instanceof ValidationError) {
          const next: Record<string, string> = {};
          err.inner.forEach((e) => {
            if (e.path) next[e.path] = e.message;
          });
          setErrors(next);
          return;
        }
        throw err;
      }
    } else {
      const formValues = {
        name: name.trim(),
        model: model.trim(),
        manufacturer: manufacturer.trim(),
        cost_in_credits: costInCredits.trim(),
        length: length.trim(),
        max_atmosphering_speed: maxAtmospheringSpeed.trim(),
        crew: crew.trim(),
        passengers: passengers.trim(),
        cargo_capacity: cargoCapacity.trim(),
        consumables: consumables.trim(),
        hyperdrive_rating: hyperdriveRating.trim(),
        MGLT: mglt.trim(),
        starship_class: starshipClass.trim(),
      };
      try {
        await starshipSchema.validate(formValues, { abortEarly: false });
      } catch (err) {
        if (err instanceof ValidationError) {
          const next: Record<string, string> = {};
          err.inner.forEach((e) => {
            if (e.path) next[e.path] = e.message;
          });
          setErrors(next);
          return;
        }
        throw err;
      }
    }

    setSubmitting(true);
    try {
      if (isPeople) {
        const person: Person = {
          name: orDefault(name, "Unknown"),
          height: orDefault(height, "n/a"),
          mass: orDefault(mass, "n/a"),
          hair_color: orDefault(hairColor, "n/a"),
          skin_color: orDefault(skinColor, "n/a"),
          eye_color: orDefault(eyeColor, "n/a"),
          birth_year: orDefault(birthYear, "n/a"),
          gender: orDefault(gender, "n/a"),
          homeworld: homeworld.trim(),
          films: [],
          species: [],
          vehicles: [],
          starships: [],
          url: "local-person-" + Date.now(),
        };
        await createItemDummy("people", person);
        addPerson(person);
        queryClient.invalidateQueries({ queryKey: ["people"] });
      } else {
        const starship: Starship = {
          name: orDefault(name, "Unknown"),
          model: orDefault(model, "n/a"),
          manufacturer: orDefault(manufacturer, "n/a"),
          cost_in_credits: orDefault(costInCredits, "unknown"),
          length: orDefault(length, "n/a"),
          max_atmosphering_speed: orDefault(maxAtmospheringSpeed, "n/a"),
          crew: orDefault(crew, "n/a"),
          passengers: orDefault(passengers, "n/a"),
          cargo_capacity: orDefault(cargoCapacity, "n/a"),
          consumables: orDefault(consumables, "n/a"),
          hyperdrive_rating: orDefault(hyperdriveRating, "n/a"),
          MGLT: orDefault(mglt, "n/a"),
          starship_class: orDefault(starshipClass, "n/a"),
          pilots: [],
          films: [],
          url: "local-starship-" + Date.now(),
        };
        await createItemDummy("starships", starship);
        addStarship(starship);
        queryClient.invalidateQueries({ queryKey: ["starships"] });
      }
      router.back();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong";
      Alert.alert("Error", message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <KeyboardAwareScrollView
      style={styles.flex}
      contentContainerStyle={[
        styles.container,
        {
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 24,
        },
      ]}
      keyboardShouldPersistTaps="handled"
      enableOnAndroid
    >
      {Object.keys(errors).length > 0 && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorBannerText}>
            Please fill in all required fields.
          </Text>
        </View>
      )}

      <View style={styles.field}>
        <Text style={styles.label}>Name *</Text>
        <TextInput
          style={[inputStyle, errors.name && styles.inputError]}
          value={name}
          onChangeText={(v) => {
            setName(v);
            clearError("name");
          }}
          placeholder={
            isPeople ? "e.g. Luke Skywalker" : "e.g. Millennium Falcon"
          }
          placeholderTextColor={placeholderColor}
        />
        {errors.name ? (
          <Text style={styles.fieldError}>{errors.name}</Text>
        ) : null}
      </View>

      {isPeople ? (
        <>
          <View style={styles.field}>
            <Text style={styles.label}>Height (cm) *</Text>
            <TextInput
              style={[inputStyle, errors.height && styles.inputError]}
              value={height}
              onChangeText={(v) => {
                setHeight(v);
                clearError("height");
              }}
              placeholder="e.g. 172"
              placeholderTextColor={placeholderColor}
              keyboardType="numeric"
            />
            {errors.height ? (
              <Text style={styles.fieldError}>{errors.height}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Mass (kg) *</Text>
            <TextInput
              style={[inputStyle, errors.mass && styles.inputError]}
              value={mass}
              onChangeText={(v) => {
                setMass(v);
                clearError("mass");
              }}
              placeholder="e.g. 77"
              placeholderTextColor={placeholderColor}
              keyboardType="numeric"
            />
            {errors.mass ? (
              <Text style={styles.fieldError}>{errors.mass}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Hair color *</Text>
            <TextInput
              style={[inputStyle, errors.hair_color && styles.inputError]}
              value={hairColor}
              onChangeText={(v) => {
                setHairColor(v);
                clearError("hair_color");
              }}
              placeholder="e.g. blond"
              placeholderTextColor={placeholderColor}
            />
            {errors.hair_color ? (
              <Text style={styles.fieldError}>{errors.hair_color}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Skin color *</Text>
            <TextInput
              style={[inputStyle, errors.skin_color && styles.inputError]}
              value={skinColor}
              onChangeText={(v) => {
                setSkinColor(v);
                clearError("skin_color");
              }}
              placeholder="e.g. fair"
              placeholderTextColor={placeholderColor}
            />
            {errors.skin_color ? (
              <Text style={styles.fieldError}>{errors.skin_color}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Eye color *</Text>
            <TextInput
              style={[inputStyle, errors.eye_color && styles.inputError]}
              value={eyeColor}
              onChangeText={(v) => {
                setEyeColor(v);
                clearError("eye_color");
              }}
              placeholder="e.g. blue"
              placeholderTextColor={placeholderColor}
            />
            {errors.eye_color ? (
              <Text style={styles.fieldError}>{errors.eye_color}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Birth year *</Text>
            <TextInput
              style={[inputStyle, errors.birth_year && styles.inputError]}
              value={birthYear}
              onChangeText={(v) => {
                setBirthYear(v);
                clearError("birth_year");
              }}
              placeholder="e.g. 1998"
              placeholderTextColor={placeholderColor}
              keyboardType="numeric"
            />
            {errors.birth_year ? (
              <Text style={styles.fieldError}>{errors.birth_year}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Gender *</Text>
            <TextInput
              style={[inputStyle, errors.gender && styles.inputError]}
              value={gender}
              onChangeText={(v) => {
                setGender(v);
                clearError("gender");
              }}
              placeholder="e.g. male"
              placeholderTextColor={placeholderColor}
            />
            {errors.gender ? (
              <Text style={styles.fieldError}>{errors.gender}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Homeworld *</Text>
            <TextInput
              style={[inputStyle, errors.homeworld && styles.inputError]}
              value={homeworld}
              onChangeText={(v) => {
                setHomeworld(v);
                clearError("homeworld");
              }}
              placeholder="e.g. Tatooine"
              placeholderTextColor={placeholderColor}
            />
            {errors.homeworld ? (
              <Text style={styles.fieldError}>{errors.homeworld}</Text>
            ) : null}
          </View>
        </>
      ) : (
        <>
          <View style={styles.field}>
            <Text style={styles.label}>Model *</Text>
            <TextInput
              style={[inputStyle, errors.model && styles.inputError]}
              value={model}
              onChangeText={(v) => {
                setModel(v);
                clearError("model");
              }}
              placeholder="e.g. YT-1300 light freighter"
              placeholderTextColor={placeholderColor}
            />
            {errors.model ? (
              <Text style={styles.fieldError}>{errors.model}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Manufacturer *</Text>
            <TextInput
              style={[inputStyle, errors.manufacturer && styles.inputError]}
              value={manufacturer}
              onChangeText={(v) => {
                setManufacturer(v);
                clearError("manufacturer");
              }}
              placeholder="e.g. Corellian Engineering Corporation"
              placeholderTextColor={placeholderColor}
            />
            {errors.manufacturer ? (
              <Text style={styles.fieldError}>{errors.manufacturer}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Cost in credits *</Text>
            <TextInput
              style={[inputStyle, errors.cost_in_credits && styles.inputError]}
              value={costInCredits}
              onChangeText={(v) => {
                setCostInCredits(v);
                clearError("cost_in_credits");
              }}
              placeholder="e.g. 100000"
              placeholderTextColor={placeholderColor}
              keyboardType="numeric"
            />
            {errors.cost_in_credits ? (
              <Text style={styles.fieldError}>{errors.cost_in_credits}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Length (m) *</Text>
            <TextInput
              style={[inputStyle, errors.length && styles.inputError]}
              value={length}
              onChangeText={(v) => {
                setLength(v);
                clearError("length");
              }}
              placeholder="e.g. 34.37"
              placeholderTextColor={placeholderColor}
              keyboardType="numeric"
            />
            {errors.length ? (
              <Text style={styles.fieldError}>{errors.length}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Max atmosphering speed *</Text>
            <TextInput
              style={[
                inputStyle,
                errors.max_atmosphering_speed && styles.inputError,
              ]}
              value={maxAtmospheringSpeed}
              onChangeText={(v) => {
                setMaxAtmospheringSpeed(v);
                clearError("max_atmosphering_speed");
              }}
              placeholder="e.g. 1050"
              placeholderTextColor={placeholderColor}
            />
            {errors.max_atmosphering_speed ? (
              <Text style={styles.fieldError}>
                {errors.max_atmosphering_speed}
              </Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Crew *</Text>
            <TextInput
              style={[inputStyle, errors.crew && styles.inputError]}
              value={crew}
              onChangeText={(v) => {
                setCrew(v);
                clearError("crew");
              }}
              placeholder="e.g. 4"
              placeholderTextColor={placeholderColor}
            />
            {errors.crew ? (
              <Text style={styles.fieldError}>{errors.crew}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Passengers *</Text>
            <TextInput
              style={[inputStyle, errors.passengers && styles.inputError]}
              value={passengers}
              onChangeText={(v) => {
                setPassengers(v);
                clearError("passengers");
              }}
              placeholder="e.g. 6"
              placeholderTextColor={placeholderColor}
            />
            {errors.passengers ? (
              <Text style={styles.fieldError}>{errors.passengers}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Cargo capacity *</Text>
            <TextInput
              style={[inputStyle, errors.cargo_capacity && styles.inputError]}
              value={cargoCapacity}
              onChangeText={(v) => {
                setCargoCapacity(v);
                clearError("cargo_capacity");
              }}
              placeholder="e.g. 100000"
              placeholderTextColor={placeholderColor}
            />
            {errors.cargo_capacity ? (
              <Text style={styles.fieldError}>{errors.cargo_capacity}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Consumables *</Text>
            <TextInput
              style={[inputStyle, errors.consumables && styles.inputError]}
              value={consumables}
              onChangeText={(v) => {
                setConsumables(v);
                clearError("consumables");
              }}
              placeholder="e.g. 2 months"
              placeholderTextColor={placeholderColor}
            />
            {errors.consumables ? (
              <Text style={styles.fieldError}>{errors.consumables}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Hyperdrive rating *</Text>
            <TextInput
              style={[
                inputStyle,
                errors.hyperdrive_rating && styles.inputError,
              ]}
              value={hyperdriveRating}
              onChangeText={(v) => {
                setHyperdriveRating(v);
                clearError("hyperdrive_rating");
              }}
              placeholder="e.g. 0.5"
              placeholderTextColor={placeholderColor}
            />
            {errors.hyperdrive_rating ? (
              <Text style={styles.fieldError}>{errors.hyperdrive_rating}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>MGLT *</Text>
            <TextInput
              style={[inputStyle, errors.MGLT && styles.inputError]}
              value={mglt}
              onChangeText={(v) => {
                setMglt(v);
                clearError("MGLT");
              }}
              placeholder="e.g. 75"
              placeholderTextColor={placeholderColor}
            />
            {errors.MGLT ? (
              <Text style={styles.fieldError}>{errors.MGLT}</Text>
            ) : null}
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Starship class *</Text>
            <TextInput
              style={[inputStyle, errors.starship_class && styles.inputError]}
              value={starshipClass}
              onChangeText={(v) => {
                setStarshipClass(v);
                clearError("starship_class");
              }}
              placeholder="e.g. Light freighter"
              placeholderTextColor={placeholderColor}
            />
            {errors.starship_class ? (
              <Text style={styles.fieldError}>{errors.starship_class}</Text>
            ) : null}
          </View>
        </>
      )}

      <Pressable
        style={[styles.button, submitting && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={submitting}
      >
        {submitting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>
            Create {isPeople ? "Person" : "Starship"}
          </Text>
        )}
      </Pressable>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { paddingHorizontal: 20 },
  field: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: "600", marginBottom: 6 },
  errorBanner: {
    backgroundColor: "#ffebee",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginBottom: 16,
  },
  errorBannerText: { color: "#c62828", fontSize: 14, fontWeight: "500" },
  inputError: { borderWidth: 1.5, borderColor: "#c62828" },
  fieldError: { color: "#c62828", fontSize: 13, marginTop: 4 },
  input: {
    height: 48,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    backgroundColor: "#f2f2f7",
  },
  button: {
    marginTop: 24,
    marginBottom: Platform.OS === "android" ? 24 : undefined,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#2f95dc",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: "#fff", fontSize: 17, fontWeight: "600" },
});
