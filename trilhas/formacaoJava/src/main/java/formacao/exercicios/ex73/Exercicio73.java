package formacao.exercicios.ex73;

import java.util.ArrayDeque;
import java.util.Deque;

public class Exercicio73 {

    public static void main(String[] args) {
        Deque<String> filaChamados = new ArrayDeque<>();
        Deque<String> pilhaUndo = new ArrayDeque<>();

        // TODO 1: Simule a fila FIFO (Ticket #101, #102, #103), atenda 2 com pollFirst() e espie com peekFirst().

        // TODO 2: Simule a pilha LIFO ("Digitou Titulo", "Aplicou Negrito", "Inseriu Tabela"),
        // desfaca 1 com pop() e espie o topo com peek().

        System.out.println("Estruturas criadas -> fila: " + filaChamados.size() + ", pilha: " + pilhaUndo.size());
    }
}
