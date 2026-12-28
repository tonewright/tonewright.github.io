---
kind: reference
summary: Every word a bone's name can have, what the marks on a name mean, and how to find a bone by its WWMI number.
---

# Bone names

A bone's name says what the bone is. You see names on `Rig` in the Blender scene and on each piece's vertex groups.
The same bone has the same name in every mod of a character.

Don't rename these bones. Overtone puts its own names back each time you open the mod.

## How a name is built

| Name | Example | Used for |
| :--- | :--- | :--- |
| A word and a side | `thigh.L` | [Body bones](#body) |
| A word, a number and a side | `forearm twist 2.L`, `index 2.R` | [Twists](#twists) and [fingers](#fingers) |
| A joint, a place and a side | `knee back.L` | [Helpers](#helpers) |
| A group, a chain, a bone and a side | `hair 3.2.L` | [Chains](#chains) |

`.L` is the character's left and `.R` the right. A bone in the middle has no side, such as `head`. Blender's mirror
tools understand these names.

If two bones would get the same name, one gets an extra number: `upper arm twist 1 2.L`.

`Rig` sorts its bones into collections: **Body**, **Fingers**, **Face**, **Hair**, **Skirt** and **Cloth**. Bones no
vertex uses are in **Unused**, which is hidden. Under **Parts** you can show the bones of one part.

## Body

| Word | The bone |
| :--- | :--- |
| `head` | Head |
| `neck` | Neck, or `neck 1` and `neck 2` if there are two |
| `chest` | Upper chest. The arms and neck hang from it. |
| `spine 1`, `spine 2` | Spine, counted up from the hips |
| `hips` | Hips. The whole body hangs from it. A guessed name may say `pelvis`. |
| `clavicle` | Collarbone |
| `upper arm` | Shoulder to elbow |
| `forearm` | Elbow to wrist |
| `hand` | Hand |
| `thigh` | Hip to knee |
| `calf` | Knee to ankle |
| `foot` | Foot |
| `toe` | All the toes |

## Twists

A twist bone turns along a limb, so the skin does not pinch when the limb rolls. Twists are in **Body**. Their numbers
usually go down the limb.

| Word | Example |
| :--- | :--- |
| `upper arm twist` | `upper arm twist 1.L` |
| `forearm twist` | `forearm twist 2.R` |
| `thigh twist` | `thigh twist 1.L` |
| `calf twist` | `calf twist 1.R` |

## Helpers

A helper is a small bone at a joint. It holds the skin in shape when the joint bends. Helpers are in **Body**.

| Joint | Between |
| :--- | :--- |
| `hip` | `hips` and `thigh` |
| `knee` | `thigh` and `calf` |
| `elbow` | `upper arm` and `forearm` |
| `shoulder` | `chest` and `upper arm`. Few characters have these. |
| `ankle` | `calf` and `foot`. Only in guessed names. |
| `wrist` | `forearm` and `hand`. Only in guessed names. |

| Place | Where |
| :--- | :--- |
| `front` | In front of the joint. `knee front` is the kneecap. |
| `mid` | Between the two. `hip mid` is the outer side of the hip. |
| `back` | Behind the joint. `knee back` is the hollow of the knee. |
| A number, as in `hip helper 1.L` | Not known. Only in guessed names. |

## Fingers

Fingers are `thumb`, `index`, `middle`, `ring` and `pinky`. Bones count out from the hand: `index 1.L` is next to the
palm and `index 3.L` is the tip.

A guessed name can also be `palm 1.L`, a bone in the palm, or `finger 6.1.R`, the first bone of a sixth finger.

## Chains

A chain is a line of bones that swings, such as a lock of hair. In `hair 3.2.L`, `3` is the chain and `2` is its second
bone. Bone `1` is nearest the body.

| Group | Collection | Holds |
| :--- | :--- | :--- |
| `hair` | **Hair** | Hair |
| `skirt` | **Skirt** | Skirts |
| `cloth` | **Cloth** | Other cloth |
| `face` | **Face** | Small bones of the face, such as the eyes |

- **Mirrored chains share a number.** `hair 3.1.L` mirrors `hair 3.1.R`.
- **Not every chain has a mirror.** A `.L` chain may have no `.R`.
- **A branch is a chain of its own.** It starts from a bone of another chain.
- **Chain numbers differ between characters.** `hair 3.2.L` on another character is another bone.

## Marks

| Name | Means | Do this |
| :--- | :--- | :--- |
| `thigh.L` | Overtone knows this bone. | Use it. |
| `~thigh.L` | Overtone guessed the name, as with a mod for an older game version or a very new character. | Pose `Rig` to check it, then use it as usual. |
| `c3.b17` | Overtone has no name for it. It is bone 17 of part 3. | Pose `Rig` to see what it moves. |
| `made.012` | The mod's own shader moves this bone in game, such as a skirt's hinge. In Blender it follows the bone it hangs from. | Weight the mod's own pieces to it like any other bone. |
| `thigh.L own` | A bone you added had a name Overtone needed, so yours was renamed. | Rename or delete yours. |

## WWMI numbers

WWMI-Tools names a bone by its number in a `Component`. Its `Component 3` is `Part 3` in Overtone. The same number in
another part is another bone.

To see a bone's number, press **N** in Blender and open **Overtone → Weights**. Select a piece to see the bone of its
active vertex group, or select `Rig` to see its active bone:

```
upper arm.L
Part 3 · 17
Also Part 1 · 4
```

This bone is number 17 in part 3 and number 4 in part 1.

To find a bone by its number:

1. Click a piece of the part the number belongs to.
2. Type the number into **Find number** and press **Enter**. The panel shows the bone, and its vertex group becomes
   the active one.

| The panel says | Means |
| :--- | :--- |
| `No bone holds that number here` | This part has no such number. Check that you clicked a piece of the right part. |
| The same bone as before | This piece has no weights on the bone you asked for. Click `Rig` to see it. |
| `Select a piece or a bone` | Click a piece or `Rig`. |
| `No active bone` | Click a bone on `Rig`, or pick a vertex group named after a bone. |

With `Rig` selected, **Find number** looks in the part of the active bone.

## When a name changes

| You see | Why |
| :--- | :--- |
| A bone you renamed has its old name back | Overtone sets the names each time you open the mod. Your weights stay. |
| A name lost its `~`, or `c3.b17` became a word | An Overtone update now knows the bone. |
| Two dumps of one character differ | Names with `~` are guesses, and a guess can differ. |
| A dump's names do not match this page | The dump is old. [Dump the character again](CREATE-A-MOD.md). |

## Next

- [The character skeleton](SKELETON.md): which bones hold the skin, and common mistakes.
- [Edit a mod in Blender](EDIT-IN-BLENDER.md): weight-paint these bones and save.
- [When to paint weights yourself](EDIT-IN-BLENDER.md#when-to-paint-weights-yourself): which bones suit hair, skirts and
  hats.
