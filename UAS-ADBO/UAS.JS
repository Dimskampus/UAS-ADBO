const Builder = {
    FENDER: "Fender",
    MARTIN: "Martin",
    GIBSON: "Gibson",
    COLLINGS: "Collings",
    OLSON: "Olson",
    RYAN: "Ryan",
    PRS: "PRS",
    ANY: "Any"
};

const Type = {
    ACOUSTIC: "Acoustic",
    ELECTRIC: "Electric"
};

const Wood = {
    INDIAN_ROSEWOOD: "Indian Rosewood",
    BRAZILIAN_ROSEWOOD: "Brazilian Rosewood",
    MAHOGANY: "Mahogany",
    MAPLE: "Maple",
    COCOBOLO: "Cocobolo",
    CEDAR: "Cedar",
    ADIRONDACK: "Adirondack",
    ALDER: "Alder",
    SITKA: "Sitka"
};

class GuitarSpec {
    constructor(builder, model, type, backWood, topWood) {
        this.builder = builder;
        this.model = model;
        this.type = type;
        this.backWood = backWood;
        this.topWood = topWood;
    }

    getBuilder() { return this.builder; }
    getModel() { return this.model; }
    getType() { return this.type; }
    getBackWood() { return this.backWood; }
    getTopWood() { return this.topWood; }
}

class Guitar {
    constructor(serialNumber, price, spec) {
        this.serialNumber = serialNumber;
        this.price = price;
        this.spec = spec;
    }

    getSerialNumber() { return this.serialNumber; }
    getPrice() { return this.price; }
    setPrice(newPrice) { this.price = newPrice; }
    getSpec() { return this.spec; }
}

class Inventory {
    constructor() {
        this.guitars = [];
    }

    addGuitar(serialNumber, price, builder, model, type, backWood, topWood) {
        const spec = new GuitarSpec(builder, model, type, backWood, topWood);
        const guitar = new Guitar(serialNumber, price, spec);
        this.guitars.push(guitar);
    }

    getGuitar(serialNumber) {
        for (const guitar of this.guitars) {
            if (guitar.getSerialNumber() === serialNumber) {
                return guitar;
            }
        }
        return null;
    }

    search(searchSpec) {
        const matchingGuitars = [];

        for (const guitar of this.guitars) {
            const guitarSpec = guitar.getSpec();

            if (searchSpec.getBuilder() !== guitarSpec.getBuilder()) continue;

            const model = searchSpec.getModel().toLowerCase();
            if ((model !== null) && (model !== "") && 
                (model !== guitarSpec.getModel().toLowerCase())) {
                continue;
            }

            if (searchSpec.getType() !== guitarSpec.getType()) continue;
            if (searchSpec.getBackWood() !== guitarSpec.getBackWood()) continue;
            if (searchSpec.getTopWood() !== guitarSpec.getTopWood()) continue;

            matchingGuitars.push(guitar);
        }

        return matchingGuitars;
    }
}

const ricksInventory = new Inventory();

ricksInventory.addGuitar("V95693", 1499.95, Builder.FENDER, "Stratocaster", Type.ELECTRIC, Wood.ALDER, Wood.ALDER);
ricksInventory.addGuitar("V95123", 1549.95, Builder.FENDER, "Stratocaster", Type.ELECTRIC, Wood.ALDER, Wood.ALDER);
ricksInventory.addGuitar("A21457", 2000.00, Builder.GIBSON, "Les Paul", Type.ELECTRIC, Wood.MAHOGANY, Wood.MAPLE);
ricksInventory.addGuitar("M10928", 1200.00, Builder.MARTIN, "D-18", Type.ACOUSTIC, Wood.MAHOGANY, Wood.ADIRONDACK);

const whatErinLikes = new GuitarSpec(
    Builder.FENDER, 
    "Stratocaster", 
    Type.ELECTRIC, 
    Wood.ALDER, 
    Wood.ALDER
);

const matchingGuitars = ricksInventory.search(whatErinLikes);

if (matchingGuitars.length > 0) {
    console.log("Erin, you might like these guitars:");
    matchingGuitars.forEach(guitar => {
        const spec = guitar.getSpec();
        console.log(`* ${spec.getBuilder()} ${spec.getModel()} ${spec.getType()}`);
        console.log(`  Serial: ${guitar.getSerialNumber()} | Price: $${guitar.getPrice()}`);
        console.log(`  Wood: ${spec.getBackWood()} / ${spec.getTopWood()}`);
    });
} else {
    console.log("Sorry, Erin, we have nothing for you.");
}