---
kind: explanation
summary: What a character's skeleton looks like, which bones every character has, and common mistakes when you weight a mesh.
---

# The character skeleton

For anyone who weights a mesh in Blender. You see the skeleton as `Rig` in a mod's scene.

| You want to know | Go to |
| :--- | :--- |
| How the character stands and how the bones hang | [What it looks like](#what-it-looks-like) |
| Which bones are on every character | [What every character shares](#what-every-character-shares) |
| Where to put weights | [Which bones hold the skin](#which-bones-hold-the-skin) |
| Why your weights came out wrong | [What catches authors out](#what-catches-authors-out) |

There are four kinds of bone:

| Kind | Example | What it does |
| :--- | :--- | :--- |
| Main bone | `thigh.L` | Moves the body: spine, arms, legs |
| Twist | `forearm twist 2.L` | Turns along a limb, so the skin does not pinch |
| Helper | `knee back.L` | Holds the skin in shape at a joint |
| Chain | `hair 3.2.L` | Swings: hair, skirts and cloth. The face's small bones are chains too. |

[Bone names](BONES.md#how-a-name-is-built) explains every name.

## What it looks like

![Camellya's skeleton from the front and the side, its main bones in black](../images/skeleton.webp)

| | |
| :--- | :--- |
| Pose | Standing, legs straight, arms down and out |
| Facing | The character looks along Blender's -Y |
| Left | `.L` is at +X, on your right when the character faces you |
| Ground | The feet stand on Z 0 |
| Size | Metres. The `head` bone is usually 1.0 to 1.5 m up. |

```
hips
├─ spine 1 ─ spine 2 ─ chest
│                      ├─ neck ─ head ─ hair, face
│                      └─ clavicle ─ upper arm ─ forearm ─ hand ─ five fingers
│                                    └ twists    ├ twists
│                                                └ elbow front, back
├─ hip front, mid, back
└─ thigh ─ calf ─ foot ─ toe
   └ twists  ├ twist
             └ knee front, back
```

Skirt and cloth chains hang from many different bones. To see what a bone moves, pose `Rig`. Posing changes nothing in
the mod.

## What every character shares

| Bones | How many | On another character |
| :--- | :--- | :--- |
| Main bones, in **Body** | 22 | The same bone. Only Buling has no `hand`. |
| **Fingers** | 15 a hand | The same bone |
| Helpers, in **Body** | Usually 14 | The same bone |
| Twists, in **Body** | 12 to 35 | The same limb, but maybe another place on it |
| **Hair** | About 60 | Another bone |
| **Skirt** | About 45 | Another bone |
| **Cloth** | About 40 | Another bone |
| **Face** | Usually a few, up to 45 | Another bone |

Weights on main bones work on any character. Weights on twists and chains do not, because the numbers differ. Bring the
mesh in together with its skeleton, and Overtone matches them for you
([What keeps the weights it came with](EDIT-IN-BLENDER.md#what-keeps-the-weights-it-came-with)).

Characters come in several body types. Between two of one type, a mesh fits as it is. On another type it keeps its own
proportions, so you may have to reshape it.

## Which bones hold the skin

The skin of a limb follows its twists as well as the limb bone. On a typical character:

| Limb | Share of its skin |
| :--- | :--- |
| Thigh | `thigh twist 1` 45%, `thigh` 25%, `thigh twist 2` 25% |
| Calf | `calf` 80%, `calf twist 1` 20% |
| Upper arm | `upper arm twist 1` 30%, `upper arm twist 2` 20%, `upper arm` 20%, `upper arm twist 3` 15% |
| Forearm | `forearm` 40%, `forearm twist 2` 35%, `forearm twist 1` 20% |

You don't have to paint this by hand. A mesh that lies on the body can copy its weights from the skin under it. Paint
only what hangs away from the body
([When to paint weights yourself](EDIT-IN-BLENDER.md#when-to-paint-weights-yourself)).

## What catches authors out

| You see | Why | Do this |
| :--- | :--- | :--- |
| Hair or a skirt does not swing | Only chain bones swing. Your mesh copied weights from the skin. | [Paint it](EDIT-IN-BLENDER.md#when-to-paint-weights-yourself) on bones of **Hair**, **Skirt** or **Cloth**. |
| Weights from another character move the wrong place | Chains and twists are numbered differently on each character. | Bring the mesh in with its skeleton ([What keeps the weights it came with](EDIT-IN-BLENDER.md#what-keeps-the-weights-it-came-with)). |
| A twist is missing | Some characters have no `thigh twist 1` or `calf twist 1`, and a forearm has 1 to 13 twists. | Look on this character's `Rig`, also in the hidden collection **Unused**. |
| You can't click a twist | The first twist often starts at the same point as its limb. | Pick it in the outliner. |
| The top of the thigh lags behind the leg | It is weighted to `hip front`, `hip mid` or `hip back`, which hang from `hips`. | Weight it to `thigh` and its twists. |
| Weights vanish when you save | The game takes four or eight weights on a vertex. | [Find the weights a save cut](PAINT-WEIGHTS.md#find-the-weights-a-save-cut). |
| A save refuses a piece | It is weighted to a bone you added. | [When a save is not taken](EDIT-IN-BLENDER.md#when-a-save-is-not-taken). |
| A number finds the wrong bone | The same number in another part is another bone. | Use the name ([WWMI numbers](BONES.md#wwmi-numbers)). |
| A name starts with `~`, or reads `c3.b17` | Overtone does not know this bone for sure. | [Marks](BONES.md#marks). |
| Chain names differ on one character | Cartethyia, Hiyuki, Hsin, Jinhsi and Rover have two skeletons. | Use the `Rig` of the model you have open. |

## Next

- [Bone names](BONES.md): every word a bone can have.
- [Paint weights in Blender](PAINT-WEIGHTS.md): paint a piece from one button.
- [Edit a mod in Blender](EDIT-IN-BLENDER.md): bring in a mesh, save and see it in game.
