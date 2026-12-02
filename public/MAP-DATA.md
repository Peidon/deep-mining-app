# Australian map boundaries

`australia-states.geojson` is derived from Natural Earth's 1:10m admin-1
states/provinces dataset, selecting features where `admin` is `Australia`.
It includes all six states, NT, ACT, Jervis Bay, Lord Howe Island, and
Macquarie Island. External territories classified separately by Natural Earth
are not included. The original user-supplied files remain unchanged.

Source: https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_10m_admin_1_states_provinces.geojson

Downloaded: 2026-11-15. Natural Earth data is public domain:
https://www.naturalearthdata.com/about/terms-of-use/

The selected features retain `STATE_NAME`, `ST_ABBREV`, and `ISO_3166_2`.
They were simplified using:

```sh
mapshaper -i australia-selected.geojson \
  -simplify 10% keep-shapes \
  -o format=geojson gj2008 australia-states.geojson
```

`gj2008` preserves clockwise exterior rings for D3's spherical rendering.
The component fits its projection to the actual geometry, including islands.
