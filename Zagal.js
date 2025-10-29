class Zagal extends Workbook{
    constructor(name1, pages1, obklad1) {
        super(name1, pages1);
        this.obklad = obklad1;
    }

    Vart() {
        return super.Vart() + 50;
    }

    printInfo() {
        return `Загальний зошит "${this.name}" з обкладинкою ${this.obklad} вартує ${this.Vart()} грн.`;
    }
}