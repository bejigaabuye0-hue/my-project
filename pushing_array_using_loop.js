
// ==========================================
// PUSHING ARRAY USING LOOP
// ==========================================

const years = [
    2007, 2008, 2009, 2010,
    2011, 2012, 2013, 2014,
    2015, 2016, 2017, 2018,
    2019, 2020, 2021, 2022
];

const ages = [];

for (let i = 0; i < years.length; i++) {

    ages.push(2016 - years[i]);

}

console.log("Years:", years);
console.log("Ages:", ages);
