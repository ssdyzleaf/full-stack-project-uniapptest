using System;
using System.Data;
using System.Data.SqlClient;
using System.Configuration;

namespace cf.DAL
{
    public sealed class DbHelperSQL_SSDYZ
    {
        private static string connectionString = string.Empty;

        /// <summary>
        /// 设置连接字符串
        /// </summary>
        /// <param name="connString">连接字符串</param>
        public static void SetConnectionString(string connString)
        {
            connectionString = connString;
        }

        /// <summary>
        /// 获取连接字符串
        /// </summary>
        public static string ConnectionString
        {
            get
            {
                if (!string.IsNullOrEmpty(connectionString))
                {
                    return connectionString;
                }
                else
                {
                    return System.Configuration.ConfigurationManager.AppSettings["ConnectionString"];
                }
            }
        }

        /// <summary>
        /// 执行SQL语句，返回影响的行数
        /// </summary>
        /// <param name="SQLString">SQL语句</param>
        /// <returns>影响的行数</returns>
        public static int ExecuteSql(string SQLString)
        {
            return ExecuteSql(SQLString, null);
        }

        /// <summary>
        /// 执行SQL语句，返回影响的行数
        /// </summary>
        /// <param name="SQLString">SQL语句</param>
        /// <param name="parameters">SQL参数</param>
        /// <returns>影响的行数</returns>
        public static int ExecuteSql(string SQLString, params SqlParameter[] parameters)
        {
            using (SqlConnection connection = new SqlConnection(ConnectionString))
            {
                using (SqlCommand cmd = new SqlCommand(SQLString, connection))
                {
                    try
                    {
                        if (parameters != null && parameters.Length > 0)
                        {
                            cmd.Parameters.AddRange(parameters);
                        }
                        connection.Open();
                        int rows = cmd.ExecuteNonQuery();
                        return rows;
                    }
                    catch (SqlException e)
                    {
                        connection.Close();
                        throw e;
                    }
                }
            }
        }

        /// <summary>
        /// 执行插入SQL语句，返回新插入记录的主键值
        /// </summary>
        /// <param name="SQLString">SQL语句</param>
        /// <param name="parameters">SQL参数</param>
        /// <returns>新插入记录的主键值</returns>
        public static object ExecuteSqlWithIdentity(string SQLString, params SqlParameter[] parameters)
        {
            using (SqlConnection connection = new SqlConnection(ConnectionString))
            {
                using (SqlCommand cmd = new SqlCommand(SQLString, connection))
                {
                    try
                    {
                        if (parameters != null && parameters.Length > 0)
                        {
                            cmd.Parameters.AddRange(parameters);
                        }
                        connection.Open();
                        object result = cmd.ExecuteScalar();
                        return result;
                    }
                    catch (SqlException e)
                    {
                        connection.Close();
                        throw e;
                    }
                }
            }
        }

        /// <summary>
        /// 执行查询语句，返回DataTable
        /// </summary>
        /// <param name="SQLString">查询语句</param>
        /// <returns>DataTable</returns>
        public static DataTable Query(string SQLString)
        {
            return Query(SQLString, null);
        }

        /// <summary>
        /// 执行查询语句，返回DataTable
        /// </summary>
        /// <param name="SQLString">查询语句</param>
        /// <param name="parameters">SQL参数</param>
        /// <returns>DataTable</returns>
        public static DataTable Query(string SQLString, params SqlParameter[] parameters)
        {
            using (SqlConnection connection = new SqlConnection(ConnectionString))
            {
                DataSet ds = new DataSet();
                try
                {
                    using (SqlCommand command = new SqlCommand(SQLString, connection))
                    {
                        if (parameters != null && parameters.Length > 0)
                        {
                            command.Parameters.AddRange(parameters);
                        }
                        connection.Open();
                        using (SqlDataAdapter adapter = new SqlDataAdapter(command))
                        {
                            adapter.Fill(ds, "ds");
                        }
                    }
                }
                catch (SqlException ex)
                {
                    throw new Exception(ex.Message);
                }
                return ds.Tables[0];
            }
        }

        /// <summary>
        /// 执行查询语句，返回第一行第一列的值
        /// </summary>
        /// <param name="SQLString">查询语句</param>
        /// <returns>查询结果</returns>
        public static object ExecuteScalar(string SQLString)
        {
            return ExecuteScalar(SQLString, null);
        }

        /// <summary>
        /// 执行查询语句，返回第一行第一列的值
        /// </summary>
        /// <param name="SQLString">查询语句</param>
        /// <param name="parameters">SQL参数</param>
        /// <returns>查询结果</returns>
        public static object ExecuteScalar(string SQLString, params SqlParameter[] parameters)
        {
            using (SqlConnection connection = new SqlConnection(ConnectionString))
            {
                using (SqlCommand cmd = new SqlCommand(SQLString, connection))
                {
                    try
                    {
                        if (parameters != null && parameters.Length > 0)
                        {
                            cmd.Parameters.AddRange(parameters);
                        }
                        connection.Open();
                        object result = cmd.ExecuteScalar();
                        return result;
                    }
                    catch (SqlException e)
                    {
                        connection.Close();
                        throw e;
                    }
                }
            }
        }

        /// <summary>
        /// 执行存储过程，返回DataSet
        /// </summary>
        /// <param name="storedProcName">存储过程名</param>
        /// <param name="parameters">SQL参数</param>
        /// <param name="tableName">表名</param>
        /// <returns>DataSet</returns>
        public static DataSet RunProcedure(string storedProcName, SqlParameter[] parameters, string tableName)
        {
            using (SqlConnection connection = new SqlConnection(ConnectionString))
            {
                DataSet ds = new DataSet();
                try
                {
                    connection.Open();
                    using (SqlCommand command = new SqlCommand(storedProcName, connection))
                    {
                        command.CommandType = CommandType.StoredProcedure;
                        if (parameters != null && parameters.Length > 0)
                        {
                            command.Parameters.AddRange(parameters);
                        }
                        using (SqlDataAdapter adapter = new SqlDataAdapter(command))
                        {
                            adapter.Fill(ds, tableName);
                        }
                    }
                }
                catch (SqlException ex)
                {
                    throw new Exception(ex.Message);
                }
                return ds;
            }
        }

        /// <summary>
        /// 获取所有表名
        /// </summary>
        /// <returns>表名集合</returns>
        public static DataTable GetAllTables()
        {
            string sql = "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE'"; 
            return Query(sql);
        }

        /// <summary>
        /// 获取表中指定字段的最大值
        /// </summary>
        /// <param name="fieldName">字段名</param>
        /// <param name="tableName">表名</param>
        /// <returns>最大值</returns>
        public static int GetMaxID(string fieldName, string tableName)
        {
            string sql = string.Format("SELECT ISNULL(MAX({0}), 0) FROM {1}", fieldName, tableName);
            object obj = ExecuteScalar(sql);
            if (obj == null || obj == DBNull.Value)
            {
                return 0;
            }
            else
            {
                return Convert.ToInt32(obj);
            }
        }

        /// <summary>
        /// 检查记录是否存在
        /// </summary>
        /// <param name="SQLString">SQL语句</param>
        /// <param name="parameters">SQL参数</param>
        /// <returns>是否存在</returns>
        public static bool Exists(string SQLString, params SqlParameter[] parameters)
        {
            object obj = ExecuteScalar(SQLString, parameters);
            int res = 0;
            if (obj != null && obj != DBNull.Value)
            {
                res = Convert.ToInt32(obj);
            }
            return res > 0;
        }
    }
}
