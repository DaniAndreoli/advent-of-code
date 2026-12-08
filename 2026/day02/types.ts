type Posicion = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';

export class Robot {
    private readonly circuito: Posicion[] = ['r', 'o', 'y', 'g', 'b', 'v'];

    private _posicion: Posicion = 'r';
    public get posicion(): Posicion {
        return this._posicion;
    }
    public set posicion(v: Posicion) {
        this._posicion = v;
    }

    private _distanciaRecorrida: number = 0;
    public get distanciaRecorrida(): number {
        return this._distanciaRecorrida;
    }
    public set distanciaRecorrida(v: number) {
        this._distanciaRecorrida = v;
    }

    private calcularDistancia(origen: Posicion, destino: Posicion): number {
        let robot = new Robot();
        robot.posicion = origen;
        robot.mover(destino)

        return robot.distanciaRecorrida;
    }

    private extenderRecorrido(recorrido: Posicion[]): Posicion[] {
        let nuevoRecorrido: Posicion[] = [];

        const spliceElement = (tramo: Posicion) => (recorrido.splice(recorrido.indexOf(tramo), 1)[0]!);
        const filterAndSplice = (tramo: Posicion) => (
            recorrido
                .filter(t => t === tramo)
                .forEach(t => (nuevoRecorrido.push(spliceElement(t))))
        );

        // el recorrido mas largo es volver al tramo actual, buscamos todos los tramos que sean iguales al inicial
        let tramoMigrado = this.posicion;
        filterAndSplice(tramoMigrado);

        // recorremos los tramos originales restantes y los movemos al nuevo recorrido hasta que no quede ninguno
        while (recorrido.length !== 0) {
            // calculamos cual es el proximo tramo de mayor distancia
            let mayorDistancia = 0;
            let tramoSiguiente;

            for (const tramo of recorrido) {
                const d = this.calcularDistancia(tramoMigrado, tramo);
                if (d > mayorDistancia) {
                    mayorDistancia = d;
                    tramoSiguiente = tramo;
                }
            }

            if (tramoSiguiente) {
                tramoMigrado = tramoSiguiente
                filterAndSplice(tramoMigrado);
            }
        }
        return nuevoRecorrido;
    }

    private mover(destino: Posicion) {
        let posIndx = this.circuito.indexOf(this.posicion);
        let pos = this.posicion;

        do {
            // avanza una posicion dentro del circuito
            posIndx++;
            pos = this.circuito[posIndx]!;

            // reiniciamos el recorrido
            if (!pos) {
                posIndx = 0
                pos = this.circuito[0]!;
            }

            this.distanciaRecorrida++;
            this.posicion = pos;
        } while (this.posicion !== destino)

        this.posicion = pos;
    }

    public recorrer(recorrido: string, recorridoExtendido: boolean = false): void {
        let tramos: Posicion[] = recorrido.split('').map(p => (p as Posicion));

        if (recorridoExtendido) {
            tramos = this.extenderRecorrido(tramos);
        }

        this.distanciaRecorrida = 0;

        for (const destino of tramos) {
            this.mover(destino);
        }
    }
}