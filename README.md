# bl0b

![bl0b in graphite and violet](https://raw.githubusercontent.com/piasek231/bl0b/main/assets/header.png)

**A dark Steam theme for Millennium.** A liquid graphite shape sits behind the library. Its edge catches the same accent as the Play button, selected games and scrollbars. The default is violet (`#8858E1`), and the palette is yours to change.

[Install](#installation) · [See the library](#inside-steam) · [Customize colors and motion](#make-it-yours)

## Inside Steam

![Counter-Strike 2 in the Steam library with a violet Play button, game list and links over the banner](https://raw.githubusercontent.com/piasek231/bl0b/main/docs/media/library.webp)

The game artwork spans the detail view. Store, DLC and community links sit in a compact icon strip on the banner. Installed titles use brighter text in the sidebar, so you can see which games are ready to play.

| Liquid motion | Accent colors |
| --- | --- |
| ![A graphite blob gently changing shape as a violet reflection follows its edge](https://raw.githubusercontent.com/piasek231/bl0b/main/docs/media/liquid.gif) | ![The same graphite surface shown with violet, mint and amber edge lighting](https://raw.githubusercontent.com/piasek231/bl0b/main/docs/media/accents.gif) |
| The contour deforms around a fixed center. The startup reveal uses the same shape. | The reflection follows the accent you choose in Millennium. |

**Around the client.** The top toolbar brings together News, Add a Game, Downloads, Notifications and Friends. The theme also covers Friends & Chat, menus and dialogs, downloads, game properties, Store and Community pages, Big Picture and the in-game overlay.

## Installation

1. Install [Millennium](https://steambrew.app/), then [download bl0b from main](https://github.com/piasek231/bl0b/archive/refs/heads/main.zip).
2. Extract the archive. Rename the folder containing `skin.json` to `bl0b` and place it in your Steam installation under `millennium/themes/`. The final path should be `<Steam>/millennium/themes/bl0b/skin.json`.
3. Open **Steam → Millennium → Themes**, select **bl0b** and apply the change. Enable theme scripts for the animated background, toolbar actions and color profiles. Reload the Steam interface if Millennium prompts you.

## Make it yours

Open **Millennium → Themes → bl0b → Configure**.

| To change | Where to go |
| --- | --- |
| Backgrounds, text and accent | Enable **General → Use custom colors**, then open **Colors** to edit the swatches. |
| Active controls | Edit the foreground color in **Colors**. Enable **Separate selection color** if selected rows should use their own palette. |
| System accent | Enable **General → Use Windows accent** to use the Windows accent for controls and the blob while keeping your other custom colors. |
| Saved palettes | In **Colors → Color profiles**, pick one of five slots. Save, load, rename, overwrite or delete a profile. Profiles remember the Windows accent setting. |
| Motion | In **Motion**, turn off the background animation or startup reveal independently. Choose **Reduced motion** for a quieter interface, or enable **3D card tilt** for library covers. |
| Community profiles | Enable **General → Style user profiles** to extend bl0b to profile pages. By default, Steam displays the owner's background and showcases. |

Tested in the Windows desktop Steam client. For a reproducible visual issue, [open an issue](https://github.com/piasek231/bl0b/issues) with the affected view, your Steam and Millennium versions, and a screenshot.
