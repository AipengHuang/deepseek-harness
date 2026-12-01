---
description: "Ada X artwork in the sidebar and on the conversation home screen."
kind: "package-reference"
---

# @adax/dsh-client-ui-brand-ada-x

English | [中文](README.zh.md)

## Summary

The Ada X Web and Desktop workspaces show the gold Ada X mark in the sidebar and on the conversation home screen. The expanded sidebar pairs the mark with the Ada X name.

## Table of Contents

- [Use this package](#use-this-package)
- [Model Experience](#model-experience)
- [Known Limitations and Deferred Work](#known-limitations-and-deferred-work)

## Use this package

The Web app bundle includes this package. Its browser entry fills `sidebar.brand.mark`, `sidebar.brand.name` and `conversation.hero.brand.mark`. The shell supplies the icon size. The [mark](src/client/assets/ada-x-mark.svg) contains the complete artwork.

## Model Experience

None, as this plugin renders artwork in the browser.

#### KV Cache effect

Model request content stays the same.

## Known Limitations and Deferred Work

- Browser installation icons and native installer artwork are packaged separately.

### Dev Note

The Web bundle registers the package. The Desktop shell renders the same browser entry.
