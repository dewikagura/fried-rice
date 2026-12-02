// A single recipe as plain text: the yolk coat is the whole idea — it lets
// cold rice fry into separate golden grains instead of one sticky clump.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Golden-Egg Fried Rice. Whisk 1 egg yolk with 1 tsp light soy; toss through 2 cups day-old cold rice till golden. Sauce: 1 tbsp light soy, 1 tsp dark soy, 1 tbsp oyster sauce, 1 tsp sesame oil, ½ tsp white pepper. Heat 1 tbsp oil in a wok till smoking. Fry 200 g diced chicken 3 min till browned. Scramble the other 2 eggs 40 sec to soft curds; fold in. Fry 3 sliced scallions, 3 minced garlic cloves, 1 tsp grated ginger 30 sec till fragrant. Add rice, press flat, sear undisturbed 1 min, toss, repeat. Pour sauce round the rim, never on the rice; toss 1 min till glossy and separate. Fold in ½ cup peas, ½ cup diced carrot; cook 1 min, kill heat, add 1 tsp sesame oil. Variations: prawns for chicken, finished with chilli crisp; or kecap manis for oyster sauce. Tips: only day-old cold rice — fresh turns to mush — never crowd it; two batches if needed. Don't stir constantly: smoke lives in the undisturbed sear. Sauce round the rim caramelises; on the rice it pools and sogs everything.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
