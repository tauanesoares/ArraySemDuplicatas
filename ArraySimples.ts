

export class ArraySimples<T> {
    private valores: T[];

  constructor(valores: T[]) {
    this.valores = valores;
  }

  /**
   * Remove elementos duplicados do array sem usar Set.
   * Retorna um novo array apenas com valores únicos.
   */
  public removeDuplicados(): T[] {
    const unicos: T[] = [];

    for (const item of this.valores) {
      // Só adiciona se ainda não existir em unicos
      if (!unicos.includes(item)) {
        unicos.push(item);
      }
    }

    return unicos;
  }
}
