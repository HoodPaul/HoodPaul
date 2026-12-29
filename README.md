# Amiga hardware projects

I’m Paul from [UK Computing Limited](https://ukcomputing.co.uk/). I work with **Jon** at [JMC Electronics](https://www.jmc-electronics.co.uk/) on upgrades and replacement parts for classic Amigas. Most of these designs started with a practical problem on my **Amiga 2000 EATX** or **4000D**.

<!-- AMIGA-GALLERY:START -->

[Memory](#memory) · [Expansion boards](#expansion-boards) · [Printed parts and repairs](#printed-parts-and-repairs) · [Building your own](#building-your-own) · [Browse tagged projects](https://github.com/search?q=user%3AHoodPaul+topic%3Aamiga+fork%3Atrue+is%3Apublic&type=repositories)

## Memory

<table>
  <tr>
    <td width="36%" align="center" valign="middle">
      <a href="https://github.com/HoodPaul/amiga-72pin-fpm-simm"><img width="100%" src="https://raw.githubusercontent.com/HoodPaul/amiga-72pin-fpm-simm/b1f5bc1b3c891a7d4587a51b0df863a5fb17bea8/docs/hardware-tests/2026-11-07/a4000d-reva7-installed-simms.png" alt="Five black A7 SIMMs installed in the Amiga 4000D motherboard"></a>
    </td>
    <td valign="middle">
      <strong><a href="https://github.com/HoodPaul/amiga-72pin-fpm-simm">72-pin FPM SIMM · Rev A7</a></strong>
      <p>We built 4 MB and 8 MB SIMMs using Hyundai chips recovered from donor modules. In our initial test, my A4000D recognised <strong>18 MB</strong> across the five modules pictured.<br><br>One 8 MB SIMM supplied <strong>2 MB of Chip RAM</strong>. Four 4 MB SIMMs supplied <strong>16 MB of Fast RAM</strong>.</p>
      <a href="https://github.com/HoodPaul/amiga-72pin-fpm-simm/blob/main/docs/2026-11-07-FIRST-A4000D-HARDWARE-TEST.md">First hardware test</a> · <a href="https://github.com/HoodPaul/amiga-72pin-fpm-simm/blob/main/docs/ASSEMBLY.md">Assembly guide</a>
    </td>
  </tr>
  <tr>
    <td width="36%" align="center" valign="middle">
      <a href="https://github.com/HoodPaul/amiga-72pin-fpm-simm-1mx4"><img width="100%" src="https://raw.githubusercontent.com/HoodPaul/amiga-72pin-fpm-simm-1mx4/7e5041cee3b2b8c5a56274f6feec3a554da6c1bd/previews/populated-4MB-front.png" alt="X1 memory module layout with eight DRAM positions populated on the front"></a>
    </td>
    <td valign="middle">
      <strong><a href="https://github.com/HoodPaul/amiga-72pin-fpm-simm-1mx4">72-pin FPM SIMM · Rev X1</a></strong>
      <p>A second layout for reusing 1M × 4 DRAMs from damaged SIMMs. Eight chips make a 4 MB module and sixteen make an 8 MB module. The X1 is an untested prototype.</p>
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
      <a href="https://github.com/HoodPaul/amiga-4000d-ide-expansion"><img width="72%" src="https://raw.githubusercontent.com/HoodPaul/amiga-4000d-ide-expansion/b3998c4a64b2f5f12d0cf31bf113526c98e8455d/previews/appearance-front.png" alt="Front view of the A4000D board showing two IDE headers and the floppy connector"></a>
    </td>
    <td valign="middle">
      <strong><a href="https://github.com/HoodPaul/amiga-4000d-ide-expansion">Amiga 4000D IDE expansion</a></strong>
      <p>This compact PCB combines two 40-pin IDE headers with a floppy pass-through. The design allows for up to four IDE devices with compatible software. Physical fit and operation still need testing.</p>
      <a href="https://github.com/HoodPaul/amiga-4000d-ide-expansion/blob/main/docs/MECHANICAL.md">Mechanical details</a> · <a href="https://github.com/HoodPaul/amiga-4000d-ide-expansion/blob/main/docs/ASSEMBLY.md">Assembly guide</a>
    </td>
  </tr>
  <tr>
    <td width="36%" align="center" valign="middle">
      <a href="https://github.com/HoodPaul/amiga-power-distribution"><img width="100%" src="https://raw.githubusercontent.com/HoodPaul/amiga-power-distribution/86d0916f4757244ae8ff09ece0b198c1e076ffbd/5V-FAN/docs/top.png" alt="The 5 V fan version of the power board with five Berg headers and one fan header"></a>
    </td>
    <td valign="middle">
      <strong><a href="https://github.com/HoodPaul/amiga-power-distribution">Drive and fan power distribution</a></strong>
      <p>One floppy power lead feeds four drives or accessories and a fan. The fan voltage is fixed on each board, so choose the layout that matches your fan. Load testing is still outstanding.</p>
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
