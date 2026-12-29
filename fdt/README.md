# Updates for the FDT

The Movetrics app updates the FDT, the plates and the Bluetooth part over the phone. It reads what is new from `https://support.movetrics.com/fdt/1/`, which is the folder `public/fdt/1/` here.

| File | What it is |
|---|---|
| `own.txt` | the list for our own FDTs; a phone reads it only after somebody has switched that on |
| `customers.txt` | the list for customers |
| `files/….mtfw` | the packages: part, version, start of the checksum. Never overwritten |

As long as there is no list, the address answers "404" and the app says "No update is available."

**Two things to know**

- **This repository is public.** A package is published for good as soon as its branch is pushed, not only when it is merged. So nothing is pushed before the owner has said yes to that package.
- **An FDT never goes back.** Once a release is confirmed on an FDT, only a newer one replaces it. Withdrawing helps everybody who does not have it yet, and nobody else.

## Once: the key of the lists

There are two keys. The **release key** signs the packages; every FDT knows it and checks each package itself. The **key of the lists** signs only the two lists, so the release key can stay in its drawer. Whoever has the key of the lists alone can offer only software that we have signed.

1. Double click `fdt/Release.command`. It sees that there is no key yet.
2. Type a passphrase of at least 12 characters, twice.
3. The key now lies in `~/.movetrics/keys/fdt-list-p256.pem` on this Mac. Keep two copies of that file in other places, and the passphrase apart from them.
4. Merge the pull request it opened. It holds only the public half, `fdt/list-key.pub.pem`. The same public half goes into the app.

If the key is lost, a new one needs a new version of the app.

## A release

**Prepare it.** Put the packages, signed with the release key, into one folder outside this repository, together with `release.json`:

```json
{
  "id": "2027-01",
  "app": 1,
  "minutes": 3,
  "text": { "en": "One sentence: what gets better.", "de": "Ein Satz: was besser wird." },
  "from": {
    "fdt": [["1.2.8.26", "1.2.8.98"]],
    "pads": [["2.9.1.0", "2.9.2.0"], ["2.9.8.0", "2.9.8.98"]],
    "bridge": [["1.4.1.0", "1.4.9.8"]]
  }
}
```

`app` is the version number of the oldest app that can do it, `minutes` the time it announces, and `from` the versions each package may replace, oldest and newest. Leave out a part that has no package. The versions above are invented.

```sh
node fdt/release.mjs add <folder>
```

It refuses

- a package that is damaged, not signed with the release key, or would allow an older version later, and versions to come from that do not fit;
- FDT software that would also take software signed on the bench. Build it with `build.py --release`: an FDT that has a bench build keeps that door open until a newer version closes it;
- FDT or Bluetooth software that does not know the release key: it could never take another release;
- the build for digital use only and the one with made-up forces (`_digital`, `_synthetic` in the file's name). Nothing else tells them apart, so do not rename the files;
- a release name or a version that was given out before with other contents, and a version older than one that was given out, also when it was withdrawn since;
- a folder inside this repository.

What is prepared lies in `fdt/.work/`, which git ignores. Nothing is public yet.

**1. Our own FDTs.** Double click `fdt/Release.command`, read what will be signed, type the passphrase. It opens a draft pull request. Merging puts it live. Measure with it for some days.

**2. Customers.** Double click `fdt/Release.command` again and choose "Give to customers". The same packages, unchanged. Merging puts it live. This works only after the list for our own FDTs is live.

## Withdraw a release

1. Double click `fdt/Release.command` and choose "Withdraw everywhere".
2. Type the passphrase and merge the pull request.

**Never use GitHub's "Revert" for this.** The number of a list only goes up. Phones ignore a list with a lower number than the one they have, so a revert withdraws nothing, and the next real list may not reach them.

`fdt/history.json` remembers every release that was ever signed, with the checksums of its packages. The tool writes it; nobody edits it. A withdrawn package may come back unchanged under a new name.

Phones that ask from then on no longer offer it and delete the package. A phone without internet can still install it for up to 30 days after it last asked. FDTs that already have it need a newer version.

## Checks

`node fdt/release.mjs check` opens both lists as strictly as the app does and compares every package with its list. It also finds packages that no list names, a release for customers that is not in our own list, a release that `history.json` does not know, and a list that is older than the live one. It runs in `npm run check`. `npm run build` runs it without asking the live site, so a wrong list stops the build and is not published.

`npm test` tries the tool with keys and packages invented in that run.

`Release.command` needs `git`, Node 22 and, to open the pull request by itself, `gh`. Without `gh` it shows the address where to open it.
