import { GoogleGenAI } from "@google/genai";
import { Order } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateInstallationPlan = async (order: Order): Promise<string> => {
  try {
    const prompt = `
      Ты профессиональный координатор монтажных работ.
      Составь краткий, но четкий план работ и список необходимых инструментов для следующего заказа:
      
      Тип работ: ${order.type}
      Адрес: ${order.address}
      Количество работников: ${order.workersRequired}
      Примечание заказчика: ${order.notes || 'Нет примечаний'}
      
      Пожалуйста, включи в ответ:
      1. Список необходимых инструментов и расходников (крепеж, лестницы и т.д.).
      2. Краткий алгоритм действий (Step-by-step).
      3. Важные предупреждения по технике безопасности для этого типа работ.
      
      Ответ должен быть на русском языке, структурированный, без лишней воды.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Не удалось сгенерировать план.";
  } catch (error) {
    console.error("Error generating plan:", error);
    return "Ошибка при обращении к ИИ помощнику. Проверьте API ключ.";
  }
};

export const analyzeSchedule = async (orders: Order[]): Promise<string> => {
  try {
    const upcomingOrders = orders
      .filter(o => o.status === 'pending' || o.status === 'in_progress')
      .map(o => `- ${o.date} ${o.time}: ${o.type} по адресу ${o.address} (${o.price} руб)`)
      .join('\n');

    if (!upcomingOrders) return "Нет предстоящих заказов для анализа.";

    const prompt = `
      Проанализируй следующий список предстоящих монтажных работ:
      ${upcomingOrders}

      Дай краткую сводку:
      1. Общая оценка загруженности.
      2. Потенциальные логистические проблемы (если заказы слишком плотно).
      3. Совет по оптимизации маршрута или подготовки.
      Ответ на русском языке.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Не удалось проанализировать расписание.";
  } catch (error) {
    console.error("Error analyzing schedule:", error);
    return "Ошибка анализа расписания.";
  }
};