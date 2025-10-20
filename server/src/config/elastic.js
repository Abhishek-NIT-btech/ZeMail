import { Client } from '@elastic/elasticsearch';

export const elasticClient = new Client({
  node: process.env.ELASTIC_NODE,
});

export const checkElasticConnection = async () => {
  try {
    await elasticClient.ping();
    console.log('Elasticsearch Connected');
    // You can also setup your index mapping here
  } catch (error) {
    console.error('Elasticsearch connection error:', error);
  }
};