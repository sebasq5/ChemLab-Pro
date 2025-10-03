let elementos = [
    // ELEMENTOS MONOVALENTES (Valencia +1)
    {
      "nombre": "hidrógeno",
      "simbolo": "H",
      "tipoValencia": "fija",
      "valencia": ["monovalente"]
    },
    {
      "nombre": "litio",
      "simbolo": "Li",
      "tipoValencia": "fija",
      "valencia": ["monovalente"]
    },
    {
      "nombre": "sodio",
      "simbolo": "Na",
      "tipoValencia": "fija",
      "valencia": ["monovalente"]
    },
    {
      "nombre": "potasio",
      "simbolo": "K",
      "tipoValencia": "fija",
      "valencia": ["monovalente"]
    },
    {
      "nombre": "rubidio",
      "simbolo": "Rb",
      "tipoValencia": "fija",
      "valencia": ["monovalente"]
    },
    {
      "nombre": "cesio",
      "simbolo": "Cs",
      "tipoValencia": "fija",
      "valencia": ["monovalente"]
    },
    {
      "nombre": "francio",
      "simbolo": "Fr",
      "tipoValencia": "fija",
      "valencia": ["monovalente"]
    },
    {
      "nombre": "plata",
      "simbolo": "Ag",
      "tipoValencia": "fija",
      "valencia": ["monovalente"]
    },
    {
      "nombre": "amonio",
      "simbolo": "NH4",
      "tipoValencia": "fija",
      "valencia": ["monovalente"]
    },
    {
      "nombre": "flúor",
      "simbolo": "F",
      "tipoValencia": "fija",
      "valencia": ["monovalente"]
    },

    // ELEMENTOS DIVALENTES (Valencia +2)
    {
      "nombre": "berilio",
      "simbolo": "Be",
      "tipoValencia": "fija",
      "valencia": ["divalente"]
    },
    {
      "nombre": "magnesio",
      "simbolo": "Mg",
      "tipoValencia": "fija",
      "valencia": ["divalente"]
    },
    {
      "nombre": "calcio",
      "simbolo": "Ca",
      "tipoValencia": "fija",
      "valencia": ["divalente"]
    },
    {
      "nombre": "estroncio",
      "simbolo": "Sr",
      "tipoValencia": "fija",
      "valencia": ["divalente"]
    },
    {
      "nombre": "bario",
      "simbolo": "Ba",
      "tipoValencia": "fija",
      "valencia": ["divalente"]
    },
    {
      "nombre": "radio",
      "simbolo": "Ra",
      "tipoValencia": "fija",
      "valencia": ["divalente"]
    },
    {
      "nombre": "zinc",
      "simbolo": "Zn",
      "tipoValencia": "fija",
      "valencia": ["divalente"]
    },
    {
      "nombre": "cadmio",
      "simbolo": "Cd",
      "tipoValencia": "fija",
      "valencia": ["divalente"]
    },
    {
      "nombre": "oxígeno",
      "simbolo": "O",
      "tipoValencia": "fija",
      "valencia": ["divalente"]
    },
    {
      "nombre": "azufre",
      "simbolo": "S",
      "tipoValencia": "variable",
      "valencia": ["divalente", "tetravalente", "hexavalente"]
    },

    // ELEMENTOS TRIVALENTES (Valencia +3)
    {
      "nombre": "boro",
      "simbolo": "B",
      "tipoValencia": "fija",
      "valencia": ["trivalente"]
    },
    {
      "nombre": "aluminio",
      "simbolo": "Al",
      "tipoValencia": "fija",
      "valencia": ["trivalente"]
    },
    {
      "nombre": "galio",
      "simbolo": "Ga",
      "tipoValencia": "fija",
      "valencia": ["trivalente"]
    },
    {
      "nombre": "indio",
      "simbolo": "In",
      "tipoValencia": "fija",
      "valencia": ["trivalente"]
    },
    {
      "nombre": "escandio",
      "simbolo": "Sc",
      "tipoValencia": "fija",
      "valencia": ["trivalente"]
    },
    {
      "nombre": "itrio",
      "simbolo": "Y",
      "tipoValencia": "fija",
      "valencia": ["trivalente"]
    },
    {
      "nombre": "lantano",
      "simbolo": "La",
      "tipoValencia": "fija",
      "valencia": ["trivalente"]
    },
    {
      "nombre": "actinio",
      "simbolo": "Ac",
      "tipoValencia": "fija",
      "valencia": ["trivalente"]
    },
    {
      "nombre": "bismuto",
      "simbolo": "Bi",
      "tipoValencia": "fija",
      "valencia": ["trivalente"]
    },
    {
      "nombre": "disprosio",
      "simbolo": "Dy",
      "tipoValencia": "fija",
      "valencia": ["trivalente"]
    },
    {
      "nombre": "erbio",
      "simbolo": "Er",
      "tipoValencia": "fija",
      "valencia": ["trivalente"]
    },
    {
      "nombre": "europio",
      "simbolo": "Eu",
      "tipoValencia": "fija",
      "valencia": ["trivalente"]
    },
    {
      "nombre": "gadolinio",
      "simbolo": "Gd",
      "tipoValencia": "fija",
      "valencia": ["trivalente"]
    },
    {
      "nombre": "holmio",
      "simbolo": "Ho",
      "tipoValencia": "fija",
      "valencia": ["trivalente"]
    },
    {
      "nombre": "iterbio",
      "simbolo": "Yb",
      "tipoValencia": "fija",
      "valencia": ["trivalente"]
    },

    // ELEMENTOS TETRAVALENTES (Valencia +4)
    {
      "nombre": "carbono",
      "simbolo": "C",
      "tipoValencia": "fija",
      "valencia": ["tetravalente"]
    },
    {
      "nombre": "silicio",
      "simbolo": "Si",
      "tipoValencia": "fija",
      "valencia": ["tetravalente"]
    },
    {
      "nombre": "germanio",
      "simbolo": "Ge",
      "tipoValencia": "fija",
      "valencia": ["tetravalente"]
    },
    {
      "nombre": "titanio",
      "simbolo": "Ti",
      "tipoValencia": "fija",
      "valencia": ["tetravalente"]
    },
    {
      "nombre": "zirconio",
      "simbolo": "Zr",
      "tipoValencia": "fija",
      "valencia": ["tetravalente"]
    },
    {
      "nombre": "hafnio",
      "simbolo": "Hf",
      "tipoValencia": "fija",
      "valencia": ["tetravalente"]
    },
    {
      "nombre": "torio",
      "simbolo": "Th",
      "tipoValencia": "fija",
      "valencia": ["tetravalente"]
    },

    // ELEMENTOS PENTAVALENTES (Valencia +5)
    {
      "nombre": "nitrógeno",
      "simbolo": "N",
      "tipoValencia": "variable",
      "valencia": ["trivalente", "pentavalente"]
    },
    {
      "nombre": "fósforo",
      "simbolo": "P",
      "tipoValencia": "variable",
      "valencia": ["trivalente", "pentavalente"]
    },
    {
      "nombre": "arsénico",
      "simbolo": "As",
      "tipoValencia": "variable",
      "valencia": ["trivalente", "pentavalente"]
    },
    {
      "nombre": "antimonio",
      "simbolo": "Sb",
      "tipoValencia": "variable",
      "valencia": ["trivalente", "pentavalente"]
    },
    {
      "nombre": "vanadio",
      "simbolo": "V",
      "tipoValencia": "variable",
      "valencia": ["trivalente", "pentavalente"]
    },
    {
      "nombre": "niobio",
      "simbolo": "Nb",
      "tipoValencia": "variable",
      "valencia": ["trivalente", "pentavalente"]
    },
    {
      "nombre": "tantalio",
      "simbolo": "Ta",
      "tipoValencia": "variable",
      "valencia": ["trivalente", "pentavalente"]
    },

    // ELEMENTOS HEXAVALENTES (Valencia +6)
    {
      "nombre": "cromo",
      "simbolo": "Cr",
      "tipoValencia": "variable",
      "valencia": ["divalente", "trivalente", "hexavalente"]
    },
    {
      "nombre": "molibdeno",
      "simbolo": "Mo",
      "tipoValencia": "variable",
      "valencia": ["divalente", "trivalente", "hexavalente"]
    },
    {
      "nombre": "wolframio",
      "simbolo": "W",
      "tipoValencia": "variable",
      "valencia": ["divalente", "trivalente", "hexavalente"]
    },
    {
      "nombre": "uranio",
      "simbolo": "U",
      "tipoValencia": "variable",
      "valencia": ["trivalente", "tetravalente", "hexavalente"]
    },

    // ELEMENTOS HEPTAVALENTES (Valencia +7)
    {
      "nombre": "cloro",
      "simbolo": "Cl",
      "tipoValencia": "variable",
      "valencia": ["monovalente", "trivalente", "pentavalente", "heptavalente"]
    },
    {
      "nombre": "bromo",
      "simbolo": "Br",
      "tipoValencia": "variable",
      "valencia": ["monovalente", "trivalente", "pentavalente", "heptavalente"]
    },
    {
      "nombre": "yodo",
      "simbolo": "I",
      "tipoValencia": "variable",
      "valencia": ["monovalente", "trivalente", "pentavalente", "heptavalente"]
    },
    {
      "nombre": "manganeso",
      "simbolo": "Mn",
      "tipoValencia": "variable",
      "valencia": ["divalente", "trivalente", "tetravalente", "hexavalente", "heptavalente"]
    },
    {
      "nombre": "renio",
      "simbolo": "Re",
      "tipoValencia": "variable",
      "valencia": ["divalente", "trivalente", "tetravalente", "hexavalente", "heptavalente"]
    },
    {
      "nombre": "tecnecio",
      "simbolo": "Tc",
      "tipoValencia": "variable",
      "valencia": ["divalente", "trivalente", "tetravalente", "hexavalente", "heptavalente"]
    },

    // ELEMENTOS CON VALENCIA VARIABLE COMUNES
    {
      "nombre": "cobre",
      "simbolo": "Cu",
      "tipoValencia": "variable",
      "valencia": ["monovalente", "divalente"]
    },
    {
      "nombre": "mercurio",
      "simbolo": "Hg",
      "tipoValencia": "variable",
      "valencia": ["monovalente", "divalente"]
    },
    {
      "nombre": "oro",
      "simbolo": "Au",
      "tipoValencia": "variable",
      "valencia": ["monovalente", "trivalente"]
    },
    {
      "nombre": "talio",
      "simbolo": "Tl",
      "tipoValencia": "variable",
      "valencia": ["monovalente", "trivalente"]
    },
    {
      "nombre": "hierro",
      "simbolo": "Fe",
      "tipoValencia": "variable",
      "valencia": ["divalente", "trivalente"]
    },
    {
      "nombre": "cobalto",
      "simbolo": "Co",
      "tipoValencia": "variable",
      "valencia": ["divalente", "trivalente"]
    },
    {
      "nombre": "níquel",
      "simbolo": "Ni",
      "tipoValencia": "variable",
      "valencia": ["divalente", "trivalente"]
    },
    {
      "nombre": "plomo",
      "simbolo": "Pb",
      "tipoValencia": "variable",
      "valencia": ["divalente", "tetravalente"]
    },
    {
      "nombre": "estaño",
      "simbolo": "Sn",
      "tipoValencia": "variable",
      "valencia": ["divalente", "tetravalente"]
    },
    {
      "nombre": "paladio",
      "simbolo": "Pd",
      "tipoValencia": "variable",
      "valencia": ["divalente", "tetravalente"]
    },
    {
      "nombre": "platino",
      "simbolo": "Pt",
      "tipoValencia": "variable",
      "valencia": ["divalente", "tetravalente"]
    },
    {
      "nombre": "cerio",
      "simbolo": "Ce",
      "tipoValencia": "variable",
      "valencia": ["trivalente", "tetravalente"]
    },
    {
      "nombre": "praseodimio",
      "simbolo": "Pr",
      "tipoValencia": "variable",
      "valencia": ["trivalente", "tetravalente"]
    },
    {
      "nombre": "terbio",
      "simbolo": "Tb",
      "tipoValencia": "variable",
      "valencia": ["trivalente", "tetravalente"]
    },
    {
      "nombre": "osmio",
      "simbolo": "Os",
      "tipoValencia": "variable",
      "valencia": ["divalente", "trivalente", "tetravalente", "hexavalente"]
    },
    {
      "nombre": "iridio",
      "simbolo": "Ir",
      "tipoValencia": "variable",
      "valencia": ["divalente", "trivalente", "tetravalente", "hexavalente"]
    }
  ];