/* Transwind machine list: photos, units and unit texts come from
   transwindtech.com (used with Transwind's permission). key/detailSlug reuse the
   Aquatic texts (services.bobinSarim.*, services.detail.<detailSlug>).
   Each feature is [unit, text, image?]: transwind.units.<unit> is the name,
   transwind.features.<text> the description. */
export const TYPES = ['coil', 'foil', 'toroid', 'cutting'];

export const LOGO = '/images/transwind/logo.webp';

export const COIL_IMAGES = [1, 2, 3].map((n) => `/images/transwind/coil-${n}.webp`);

const machine = (slug, key, detailSlug, type, suitableCoils, images, features) => ({
    slug,
    key,
    detailSlug,
    type,
    suitableCoils,
    image: images[0],
    images,
    features: features.map(([unit, text, image]) => ({ unit, text, image })),
});

export const MACHINES = [
    machine(
        'lv-coil-winding-machine', 'agBobin', 'ag-bobin-sarim-makinesi', 'coil', true,
        [
            '/images/transwind/machines/lv-coil-winding-machine-1.webp',
            '/images/transwind/machines/lv-coil-winding-machine-2.webp',
            '/images/transwind/machines/lv-coil-winding-machine-3.webp',
        ],
        [
            ['plc', 'hmi', '/images/transwind/units/lv-coil-winding-machine-plc.webp'],
            ['headstock', 'headstock', '/images/transwind/units/lv-coil-winding-machine-headstock.webp'],
            ['tailstock', 'tailUnload', '/images/transwind/units/lv-coil-winding-machine-tailstock.webp'],
            ['bobbinDecoiler', 'bobbinRack', '/images/transwind/units/lv-coil-winding-machine-bobbinDecoiler.webp'],
            ['wireGuide', 'wireGuide', '/images/transwind/units/lv-coil-winding-machine-wireGuide.webp'],
            ['traverse', 'traverseTension', '/images/transwind/units/lv-coil-winding-machine-traverse.webp'],
        ]
    ),
    machine(
        'hv-coil-winding-machine', 'ygBobin', 'yg-bobin-sarim-makinesi', 'coil', true,
        [
            '/images/transwind/machines/hv-coil-winding-machine-1.webp',
            '/images/transwind/machines/hv-coil-winding-machine-2.webp',
        ],
        [
            ['plc', 'hmi', '/images/transwind/units/hv-coil-winding-machine-plc.webp'],
            ['tailstock', 'tailAlign', '/images/transwind/units/hv-coil-winding-machine-tailstock.webp'],
            ['bobbinDecoiler', 'bobbinRack', '/images/transwind/units/hv-coil-winding-machine-bobbinDecoiler.webp'],
            ['mandrel', 'mandrelExpand'],
            ['wireGuide', 'wireGuide', '/images/transwind/units/hv-coil-winding-machine-wireGuide.webp'],
            ['traverse', 'traverse'],
        ]
    ),
    machine(
        'lv-foil-winding-machine', 'agFolyo', 'ag-folyo-sarim-makinesi', 'foil', true,
        [
            '/images/transwind/machines/lv-foil-winding-machine-1.webp',
            '/images/transwind/machines/lv-foil-winding-machine-2.webp',
            '/images/transwind/machines/lv-foil-winding-machine-3.webp',
        ],
        [
            ['plc', 'hmi', '/images/transwind/units/lv-foil-winding-machine-plc.webp'],
            ['headstock', 'headstock', '/images/transwind/units/lv-foil-winding-machine-headstock.webp'],
            ['tailstock', 'tailUnload', '/images/transwind/units/lv-foil-winding-machine-tailstock.webp'],
            ['foilCutter', 'foilCutter', '/images/transwind/units/lv-foil-winding-machine-foilCutter.webp'],
            ['foilFeeder', 'foilFeeder', '/images/transwind/units/lv-foil-winding-machine-foilFeeder.webp'],
            ['insulation', 'insulationShaft', '/images/transwind/units/lv-foil-winding-machine-insulation.webp'],
            ['align', 'align', '/images/transwind/units/lv-foil-winding-machine-align.webp'],
            ['weld', 'weld', '/images/transwind/units/lv-foil-winding-machine-weld.webp'],
            ['decoiler', 'decoilerHydraulic', '/images/transwind/units/lv-foil-winding-machine-decoiler.webp'],
            ['edgeStrip', 'edgeStrip', '/images/transwind/units/lv-foil-winding-machine-edgeStrip.webp'],
        ]
    ),
    machine(
        'hv-foil-winding-machine', 'ygFolyo', 'yg-folyo-sarim-makinesi', 'foil', true,
        [
            '/images/transwind/machines/hv-foil-winding-machine-1.webp',
            '/images/transwind/machines/hv-foil-winding-machine-2.webp',
            '/images/transwind/machines/hv-foil-winding-machine-3.webp',
        ],
        [
            ['windingUnit', 'windingUnit', '/images/transwind/units/hv-foil-winding-machine-windingUnit.webp'],
            ['tailstock', 'tailFace', '/images/transwind/units/hv-foil-winding-machine-tailstock.webp'],
            ['decoiler', 'decoilerTension', '/images/transwind/units/hv-foil-winding-machine-decoiler.webp'],
            ['insulation', 'insulationMulti', '/images/transwind/units/hv-foil-winding-machine-insulation.webp'],
            ['align', 'align', '/images/transwind/units/hv-foil-winding-machine-align.webp'],
            ['burr', 'burr', '/images/transwind/units/hv-foil-winding-machine-burr.webp'],
            ['weld', 'weld', '/images/transwind/units/hv-foil-winding-machine-weld.webp'],
        ]
    ),
    machine(
        'edge-winding-machine', 'kenarSarim', 'kenar-sarim-makinesi', 'coil', true,
        [
            '/images/transwind/machines/edge-winding-machine-1.webp',
            '/images/transwind/machines/edge-winding-machine-2.webp',
            '/images/transwind/machines/edge-winding-machine-3.webp',
        ],
        [
            ['plc', 'hmi', '/images/transwind/units/edge-winding-machine-plc.webp'],
            ['tailstock', 'tailFace', '/images/transwind/units/edge-winding-machine-tailstock.webp'],
            ['bobbinDecoiler', 'bobbinRail', '/images/transwind/units/edge-winding-machine-bobbinDecoiler.webp'],
            ['mandrel', 'mandrelEdge', '/images/transwind/units/edge-winding-machine-mandrel.webp'],
            ['wireGuide', 'wireGuide', '/images/transwind/units/edge-winding-machine-wireGuide.webp'],
            ['servoTraverse', 'traverseServo', '/images/transwind/units/edge-winding-machine-servoTraverse.webp'],
            ['press', 'press', '/images/transwind/units/edge-winding-machine-press.webp'],
        ]
    ),
    machine(
        'bench-top-machine', 'masaustu', 'masaustu-bobin-sarim-makinesi', 'coil', true,
        [
            '/images/transwind/machines/bench-top-machine-1.webp',
            '/images/transwind/machines/bench-top-machine-2.webp',
            '/images/transwind/machines/bench-top-machine-3.webp',
        ],
        [
            ['controller', 'benchController', '/images/transwind/units/bench-top-machine-controller.webp'],
            ['headstock', 'benchHead', '/images/transwind/units/bench-top-machine-headstock.webp'],
            ['tailstock', 'tailBench', '/images/transwind/units/bench-top-machine-tailstock.webp'],
            ['wireGuide', 'benchGuide', '/images/transwind/units/bench-top-machine-wireGuide.webp'],
        ]
    ),
    machine(
        'toroidal-core-winding-machine', 'toroidNuve', 'toroid-nuve-sarim-makinesi', 'toroid', true,
        [
            '/images/transwind/machines/toroidal-core-winding-machine-1.webp',
            '/images/transwind/machines/toroidal-core-winding-machine-2.webp',
        ],
        [
            ['decoiler', 'decoilerTension', '/images/transwind/units/toroidal-core-winding-machine-decoiler.webp'],
            ['stripFeeder', 'stripFeeder', '/images/transwind/units/toroidal-core-winding-machine-stripFeeder.webp'],
            ['punch', 'punch', '/images/transwind/units/toroidal-core-winding-machine-punch.webp'],
            ['centering', 'centering', '/images/transwind/units/toroidal-core-winding-machine-centering.webp'],
            ['weld', 'weld', '/images/transwind/units/toroidal-core-winding-machine-weld.webp'],
        ]
    ),
    machine(
        'toroidal-coil-winding-machine', 'toroidBobin', 'toroid-bobin-sarim-makinesi', 'toroid', false,
        [
            '/images/transwind/machines/toroidal-coil-winding-machine-1.webp',
            '/images/transwind/machines/toroidal-coil-winding-machine-2.webp',
            '/images/transwind/machines/toroidal-coil-winding-machine-3.webp',
        ],
        [
            ['head', 'head', '/images/transwind/units/toroidal-coil-winding-machine-head.webp'],
            ['shuttle', 'shuttle', '/images/transwind/units/toroidal-coil-winding-machine-shuttle.webp'],
            ['coreRollers', 'coreRollers', '/images/transwind/units/toroidal-coil-winding-machine-coreRollers.webp'],
            ['plc', 'touch', '/images/transwind/units/toroidal-coil-winding-machine-plc.webp'],
        ]
    ),
    machine(
        'cut-to-length-line', 'boyKesme', 'boy-kesme-hatti', 'cutting', false,
        [
            '/images/transwind/machines/cut-to-length-line-1.webp',
            '/images/transwind/machines/cut-to-length-line-2.webp',
            '/images/transwind/machines/cut-to-length-line-3.webp',
        ],
        [
            ['decoiler', 'decoilerTension', '/images/transwind/units/cut-to-length-line-decoiler.webp'],
            ['servoFeed', 'servoFeed', '/images/transwind/units/cut-to-length-line-servoFeed.webp'],
            ['punchShear', 'punchShear', '/images/transwind/units/cut-to-length-line-punchShear.webp'],
            ['loop', 'loop', '/images/transwind/units/cut-to-length-line-loop.webp'],
            ['plc', 'hmi', '/images/transwind/units/cut-to-length-line-plc.webp'],
        ]
    ),
    machine(
        'hv-coil-winding-graded-insulation', 'kademeliYg', 'kademeli-izolasyonlu-yg-sarim', 'coil', true,
        [
            '/images/transwind/machines/hv-coil-winding-graded-insulation-1.webp',
            '/images/transwind/machines/hv-coil-winding-graded-insulation-2.webp',
            '/images/transwind/machines/hv-coil-winding-graded-insulation-3.webp',
        ],
        [
            ['plc', 'hmi', '/images/transwind/units/hv-coil-winding-graded-insulation-plc.webp'],
            ['tailstock', 'tailSwivel', '/images/transwind/units/hv-coil-winding-graded-insulation-tailstock.webp'],
            ['bobbinDecoiler', 'bobbinRack', '/images/transwind/units/hv-coil-winding-graded-insulation-bobbinDecoiler.webp'],
            ['gradedFeed', 'gradedFeed', '/images/transwind/units/hv-coil-winding-graded-insulation-gradedFeed.webp'],
            ['wireGuide', 'wireGuide', '/images/transwind/units/hv-coil-winding-graded-insulation-wireGuide.webp'],
            ['stitch', 'stitch', '/images/transwind/units/hv-coil-winding-graded-insulation-stitch.webp'],
            ['flatten', 'flatten', '/images/transwind/units/hv-coil-winding-graded-insulation-flatten.webp'],
        ]
    ),
];
