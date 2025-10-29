class Workbook {
    constructor(name1, pages1) {
        if (name1 && pages1>0){
            this.name = name1;
            this.pages = pages1;
        }
        else {
            this.name = "Для математики";
            this.pages = 24;
        }
    }

    Vart(){
        return this.pages * 15;
    }

    printInfo() {
        return `Зошит "${this.name}" вартує ${this.Vart()} грн.`;
    }
}