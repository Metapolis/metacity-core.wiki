export interface ChartDataGetterInterface {
  setFilter<T>(filter: T);
  getChartData<T>(neededData?: T);
}
