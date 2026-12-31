# Amiga hardware projects

I’m Paul from [UK Computing Limited](https://ukcomputing.co.uk/). I work with **Jon** at [JMC Electronics](https://www.jmc-electronics.co.uk/) on upgrades and replacement parts for classic Amigas. Most of these designs started with a practical problem on my **Amiga 2000 EATX** or **4000D**.

<!-- AMIGA-GALLERY:START -->

[My Amiga builds](#my-amiga-builds) · [Memory](#memory) · [Expansion boards](#expansion-boards) · [Printed parts and repairs](#printed-parts-and-repairs) · [Building your own](#building-your-own) · [Browse tagged projects](https://github.com/search?q=user%3AHoodPaul+topic%3Aamiga+fork%3Atrue+is%3Apublic&type=repositories)

## My Amiga builds

[**Browse the website**](https://hoodpaul.github.io/amiga-builds/) · [Hardware projects](https://hoodpaul.github.io/amiga-builds/projects.html) · [Parts and suppliers](https://hoodpaul.github.io/amiga-builds/parts.html) · [GitHub files](https://github.com/HoodPaul/amiga-builds/blob/main/README.md)

| Build diary | Inside the machine |
| --- | --- |
| [Amiga 2000 EATX](https://hoodpaul.github.io/amiga-builds/builds/a2000-eatx.html) | Fractal Design Focus G, N2630 build and a custom three-drive caddy. |
| [Amiga 4000D](https://hoodpaul.github.io/amiga-builds/builds/a4000d.html) | Black RetroZen desktop, BFG9060, Mediator and the first test of our custom 72-pin FPM SIMMs. |

**Also in the collection** · [Amiga 500](https://hoodpaul.github.io/amiga-builds/builds/a500.html) · [Amiga 600](https://hoodpaul.github.io/amiga-builds/builds/a600.html) · [Amiga 1200](https://hoodpaul.github.io/amiga-builds/builds/a1200.html) · [Amiga 1200 Tower](https://hoodpaul.github.io/amiga-builds/builds/a1200-tower.html) · [Raspberry Pi 500+ (emulation)](https://hoodpaul.github.io/amiga-builds/builds/emulated-amiga.html)

## Memory

<table>
  <tr>
    <td width="36%" align="center" valign="middle">
      <a href="https://github.com/HoodPaul/amiga-72pin-fpm-simm-1mx16"><img width="100%" src="https://raw.githubusercontent.com/HoodPaul/amiga-72pin-fpm-simm-1mx16/d3e99a2dc3838de87a76dd99e91f068394c53177/previews/kicad-front.png" alt="Black 72-pin FPM SIMM (Rev A7) with two DRAM footprints on the front, white silkscreen and gold edge contacts"></a>
    </td>
    <td valign="middle">
      <strong><a href="https://github.com/HoodPaul/amiga-72pin-fpm-simm-1mx16">Amiga 72-pin FPM SIMM (1M×16)</a></strong>
      <p>We built 4 MB and 8 MB SIMMs on Rev A7 boards using Hyundai chips recovered from donor modules. In our first test, my A4000D recognised <strong>18 MB</strong> across five SIMMs.<br><br>One 8 MB SIMM supplied <strong>2 MB of Chip RAM</strong>. Four 4 MB SIMMs supplied <strong>16 MB of Fast RAM</strong>.</p>
      <a href="https://github.com/HoodPaul/amiga-72pin-fpm-simm-1mx16/blob/main/docs/2026-11-07-FIRST-A4000D-HARDWARE-TEST.md">First hardware test</a> · <a href="https://github.com/HoodPaul/amiga-72pin-fpm-simm-1mx16/blob/main/docs/hardware-tests/2026-11-07/a4000d-reva7-installed-simms.png">Installed modules</a> · <a href="https://github.com/HoodPaul/amiga-72pin-fpm-simm-1mx16/blob/main/docs/ASSEMBLY.md">Assembly guide</a>
    </td>
  </tr>
  <tr>
    <td width="36%" align="center" valign="middle">
      <a href="https://github.com/HoodPaul/amiga-72pin-fpm-simm-1mx4"><img width="100%" src="https://raw.githubusercontent.com/HoodPaul/amiga-72pin-fpm-simm-1mx4/cc4ba4ea830ba563fc9f6d15a8e5571a91b2f289/previews/kicad-front.png" alt="Black 72-pin FPM SIMM (Rev X1) with eight DRAM footprints on the front, white silkscreen and gold edge contacts"></a>
    </td>
    <td valign="middle">
      <strong><a href="https://github.com/HoodPaul/amiga-72pin-fpm-simm-1mx4">Amiga 72-pin FPM SIMM (1M×4)</a></strong>
      <p>Rev X1 reuses working chips from damaged SIMMs. Eight chips make a 4 MB module and sixteen make an 8 MB module. This prototype has yet to be tested in hardware.</p>
      <a href="https://github.com/HoodPaul/amiga-72pin-fpm-simm-1mx4/blob/main/ASSEMBLY.md">Assembly guide</a> · <a href="https://github.com/HoodPaul/amiga-72pin-fpm-simm-1mx4/blob/main/validation/RELEASE-REVIEW.md">Design review</a>
    </td>
  </tr>
</table>

## Expansion boards

<table>
  <tr>
    <td width="36%" align="center" valign="middle">
      <a href="https://github.com/HoodPaul/amiga-2000-3000-rgb-to-hdmi"><img width="100%" src="https://raw.githubusercontent.com/HoodPaul/amiga-2000-3000-rgb-to-hdmi/d517e0a8b4243634ee7a618b2346790f38768e8c/kicad_AmigaAdapter/VideoSlot/UKC_JMC_Paula/output/RGBtoHDMI_Paula_Rev8_Preview.png" alt="Black Rev 8 video-slot PCB with white silkscreen, gold edge contacts and a separate Paula audio header"></a>
    </td>
    <td valign="middle">
      <strong><a href="https://github.com/HoodPaul/amiga-2000-3000-rgb-to-hdmi">RGBtoHDMI with Paula audio</a></strong>
      <p>A Raspberry Pi Zero provides HDMI video for the A2000 and A3000. Our Rev 8 modification adds a separate stereo output from Paula to AmiGUS. This revision awaits hardware testing.</p>
      <a href="https://github.com/HoodPaul/amiga-2000-3000-rgb-to-hdmi/blob/master/kicad_AmigaAdapter/VideoSlot/UKC_JMC_Paula/README.md">Wiring guide</a> · <a href="https://github.com/HoodPaul/amiga-2000-3000-rgb-to-hdmi/blob/master/kicad_AmigaAdapter/VideoSlot/UKC_JMC_Paula/docs/technical-notes.md">Technical notes</a>
    </td>
  </tr>
  <tr>
    <td width="36%" align="center" valign="middle">
      <a href="https://github.com/HoodPaul/amiga-ppc-carrier"><img width="100%" src="https://raw.githubusercontent.com/HoodPaul/amiga-ppc-carrier/9b9804771e92d74042eca8a6a73c97bfe7717a22/Amiga-PPC-v1.0/Reference/Front.png" alt="Amiga PPC Carrier Rev 1.0 front layout with the detachable fan plate on the right"></a>
    </td>
    <td valign="middle">
      <strong><a href="https://github.com/HoodPaul/amiga-ppc-carrier">Amiga PPC Carrier</a></strong>
      <p>Active development. Our untested Rev 1.0 prototype pairs a Motorola / Emerson PrPMC8005E-1259 PowerPC module with a 32-bit PCI slot on the A4000D Mediator. The module and bracket still need a physical fit check.</p>
      <a href="https://github.com/HoodPaul/amiga-ppc-carrier/blob/main/REVIEW.md">Review checklist</a> · <a href="https://github.com/HoodPaul/amiga-ppc-carrier/blob/main/DISCLAIMER.md">Development notice</a>
    </td>
  </tr>
  <tr>
    <td width="36%" align="center" valign="middle">
      <a href="https://github.com/HoodPaul/amiga-4000d-ide-expansion"><img width="72%" src="https://raw.githubusercontent.com/HoodPaul/amiga-4000d-ide-expansion/5e8c377cc9b89ea9f52ef977c23135db7c787319/previews/kicad-front.png" alt="Black A4000D IDE expansion PCB with white connector labels and gold through-hole pads"></a>
    </td>
    <td valign="middle">
      <strong><a href="https://github.com/HoodPaul/amiga-4000d-ide-expansion">Amiga 4000D IDE expansion</a></strong>
      <p>Our Rev 0.1 board fitted perfectly and worked on the A4000D. We needed IDEfix to see both 40-pin IDE channels. The board also has a 34-pin floppy pass-through.</p>
      <a href="https://github.com/HoodPaul/amiga-4000d-ide-expansion/blob/main/docs/MECHANICAL.md">Mechanical details</a> · <a href="https://github.com/HoodPaul/amiga-4000d-ide-expansion/blob/main/docs/ASSEMBLY.md">Assembly guide</a>
    </td>
  </tr>
  <tr>
    <td width="36%" align="center" valign="middle">
      <a href="https://github.com/HoodPaul/amiga-power-distribution"><img width="100%" src="https://raw.githubusercontent.com/HoodPaul/amiga-power-distribution/51160f714ccff1a78f5ea865b3b3edbe711bcb8a/5V-FAN/docs/kicad-front.png" alt="Black power distribution board with gold pads and a white 5V marking beside the fan header"></a><br><a href="https://github.com/HoodPaul/amiga-power-distribution"><img width="100%" src="https://raw.githubusercontent.com/HoodPaul/amiga-power-distribution/51160f714ccff1a78f5ea865b3b3edbe711bcb8a/12V-FAN/docs/kicad-front.png" alt="Black power distribution board with gold pads and a white 12V marking beside the fan header"></a>
    </td>
    <td valign="middle">
      <strong><a href="https://github.com/HoodPaul/amiga-power-distribution">Drive and fan power distribution</a></strong>
      <p>One floppy power lead feeds four drives or accessories and a fan. The upper board takes a <strong>5 V fan</strong> and the lower board takes a <strong>12 V fan</strong>. Load testing is still outstanding.</p>
      <a href="https://github.com/HoodPaul/amiga-power-distribution/blob/main/5V-FAN/README.md">5 V fan board</a> · <a href="https://github.com/HoodPaul/amiga-power-distribution/blob/main/12V-FAN/README.md">12 V fan board</a>
    </td>
  </tr>
</table>

## Printed parts and repairs

<table>
  <tr>
    <td width="36%" align="center" valign="middle">
      <a href="https://github.com/HoodPaul/amiga-3d-prints"><img width="100%" src="https://raw.githubusercontent.com/HoodPaul/amiga-3d-prints/f9c74ea880b5bca38b54a1527572ca4650dceb3e/drive-caddy-2000-eatx/Preview.png" alt="Front and rear views of the two-piece A2000 EATX drive caddy"></a>
    </td>
    <td valign="middle">
      <strong><a href="https://github.com/HoodPaul/amiga-3d-prints">3D-printed Amiga parts</a></strong>
      <p>Fitting a slim optical drive and two floppy drives into a Fractal Design Focus G led to the caddy shown here. The collection also includes a BlueSCSI tray, port brackets and power board mounts.</p>
      <a href="https://github.com/HoodPaul/amiga-3d-prints/blob/main/drive-caddy-2000-eatx/README.md">A2000 EATX caddy</a> · <a href="https://github.com/HoodPaul/amiga-3d-prints/blob/main/bluescsi-a4000-tray/README.md">A4000 BlueSCSI tray</a>
    </td>
  </tr>
  <tr>
    <td width="36%" align="center" valign="middle">
      <a href="https://github.com/HoodPaul/amiga-db23-alternative"><img width="100%" src="https://raw.githubusercontent.com/HoodPaul/amiga-db23-alternative/bfb59877cfdbdb34dfc387bd6c961d72dddcd846/docs/images/connector.png" alt="A female DB23 socket in the printed right-angle bracket"></a>
    </td>
    <td valign="middle">
      <strong><a href="https://github.com/HoodPaul/amiga-db23-alternative">Right-angle DB23 connector</a></strong>
      <p>A printed bracket and 23 formed wires turn a solder-cup DB23 into a right-angle connector. The same bracket fits the male video plug and the female external floppy socket.</p>
      <a href="https://github.com/HoodPaul/amiga-db23-alternative/blob/main/docs/Amiga-DB23-Alternative.pdf">Illustrated guide (PDF)</a> · <a href="https://github.com/HoodPaul/amiga-db23-alternative/blob/main/docs/assembly.md">Assembly steps</a>
    </td>
  </tr>
</table>

<!-- AMIGA-GALLERY:END -->

## Building your own

We share these hobby projects for personal and non-commercial builds. Check each project’s licence, safety notes and test results before ordering parts. For commercial enquiries, [get in touch](https://ukcomputing.co.uk/contact-us/).

*Created by Paul and Jon with AI assistance through Codex. Each repository credits the original designs and templates it uses.*
