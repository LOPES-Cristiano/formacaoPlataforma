public class Exercicio07 {
    static int estoque = 5;

    static synchronized String vender(int qtd) {
        if (qtd > estoque) return "BLOQUEADA (estoque insuficiente)";
        estoque -= qtd;
        return "OK (restam " + estoque + ")";
    }

    public static void main(String[] args) {
        System.out.println("Venda 1: " + vender(3));
        System.out.println("Venda 2: " + vender(4));
    }
}
